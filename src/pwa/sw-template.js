/* ==========================================================================
   SERVICE WORKER do portfólio (modelo)

   ATENÇÃO: este arquivo é só o MODELO. No `npm run build`, o plugin "pwa-service-worker"
   (vite.config.js) troca __CACHE_VERSION__ e __PRECACHE_LIST__ pelos valores reais e grava
   o resultado em dist/sw.js. Ele não é importado por nenhum outro arquivo.

   Estratégias:
   1. PRECACHE (instalação): todos os arquivos essenciais do jogo (HTML, CSS, JS, capas,
      recortes, ícones, música de fundo, manifesto) são baixados e guardados no aparelho
      já na primeira visita → o jogo abre e roda sem internet.
   2. Página (navegação): tenta a rede primeiro (para pegar a versão mais nova); sem internet,
      usa o index.html guardado.
   3. Pasta docs/ (PDFs, vídeos e áudios dos recortes, currículo): grandes demais para baixar
      de uma vez (~75 MB). Ficam guardados SÓ depois de abertos uma vez com internet.
   4. Outros sites (LinkedIn, YouTube, contador de visitantes…): nunca passam por aqui; precisam
      de internet.

   Versões: cada build gera um nome de cache novo (hash do conteúdo). Ao ativar, o service worker
   apaga os caches de versões antigas (o cache da pasta docs/ é mantido).
   ========================================================================== */

const VERSION = '__CACHE_VERSION__'
const PRECACHE = `portfolio-core-${VERSION}`
const RUNTIME = 'portfolio-docs-v1'
/** Caminhos relativos a este arquivo (a raiz do site publicado). */
const PRECACHE_URLS = __PRECACHE_LIST__

/** Endereço absoluto de um caminho relativo à pasta do site. */
const abs = (path) => new URL(path, self.registration.scope).href

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(PRECACHE).then((cache) =>
      // um por um: se um arquivo falhar (rede instável), os outros continuam guardados
      Promise.all(PRECACHE_URLS.map((u) => cache.add(new Request(abs(u), { cache: 'reload' })).catch(() => null))),
    ),
  )
})

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith('portfolio-core-') && k !== PRECACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  )
})

/**
 * Responde a um pedido com "Range" (áudio/vídeo pedem pedaços do arquivo) a partir da
 * resposta completa guardada. O Safari exige isso para tocar mídia vinda do cache.
 */
async function rangeResponse(request, full) {
  const range = request.headers.get('range')
  const m = /bytes=(\d*)-(\d*)/.exec(range || '')
  if (!m) return full
  const blob = await full.blob()
  const start = m[1] ? Number(m[1]) : 0
  const end = m[2] ? Math.min(Number(m[2]), blob.size - 1) : blob.size - 1
  if (start >= blob.size) return new Response(null, { status: 416, headers: { 'Content-Range': `bytes */${blob.size}` } })
  return new Response(blob.slice(start, end + 1), {
    status: 206,
    statusText: 'Partial Content',
    headers: {
      'Content-Type': full.headers.get('Content-Type') || 'application/octet-stream',
      'Content-Range': `bytes ${start}-${end}/${blob.size}`,
      'Content-Length': String(end - start + 1),
      'Accept-Ranges': 'bytes',
    },
  })
}

self.addEventListener('fetch', (event) => {
  const { request } = event
  if (request.method !== 'GET') return
  const url = new URL(request.url)
  const scope = new URL(self.registration.scope)
  if (url.origin !== scope.origin || !url.pathname.startsWith(scope.pathname)) return // outros sites: direto na rede

  const isDoc = url.pathname.startsWith(`${scope.pathname}docs/`)
  // 2. Página: rede primeiro; sem internet, o index.html guardado (PDFs de docs/ abertos em outra aba seguem a regra 3)
  if (request.mode === 'navigate' && !isDoc) {
    event.respondWith(
      fetch(request).catch(async () => (await caches.match(abs('./index.html'), { ignoreSearch: true })) || (await caches.match(abs('./'))) || Response.error()),
    )
    return
  }

  event.respondWith(
    (async () => {
      const cached = await caches.match(request.url, { ignoreSearch: true })
      if (cached) return request.headers.has('range') ? rangeResponse(request, cached) : cached
      // Pedido de pedaço (mídia) de um arquivo ainda não guardado: só a rede
      if (request.headers.has('range')) return fetch(request)
      const response = await fetch(request)
      // 3. docs/: guarda depois de aberto uma vez (só respostas completas e válidas)
      if (isDoc && response.ok && response.status === 200) {
        const copy = response.clone()
        caches.open(RUNTIME).then((c) => c.put(request.url, copy)).catch(() => {})
      }
      return response
    })(),
  )
})
