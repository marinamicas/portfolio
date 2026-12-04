import { defineConfig } from 'vite'
import { createHash } from 'node:crypto'
import { readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs'
import { join, relative, resolve, sep } from 'node:path'

/* ==========================================================================
   PLUGIN "pwa-service-worker" (PWA / off-line, sem dependência extra)

   Depois do build, lista todos os arquivos de dist/ (menos a pasta docs/, grande demais,
   e arquivos só para buscadores), calcula um "carimbo" (hash) do conteúdo e grava dist/sw.js
   a partir do modelo src/pwa/sw-template.js. Assim o service worker sempre conhece os nomes
   reais dos arquivos gerados (que mudam a cada build, ex.: index-AbC123.js).

   Onde mexer:
   - O que NÃO entra no pacote off-line → SKIP abaixo.
   - Como o service worker responde → src/pwa/sw-template.js.
   ========================================================================== */
function pwaServiceWorker() {
  /** Caminhos (relativos a dist/) que não são guardados na instalação. */
  const SKIP = [/^docs\//, /^sw\.js$/, /^robots\.txt$/, /^sitemap\.xml$/, /^og-image\.jpg$/]
  let outDir = 'dist'
  let root = process.cwd()
  /** Lista todos os arquivos de uma pasta (recursivo). */
  const walk = (dir) => readdirSync(dir).flatMap((name) => (statSync(join(dir, name)).isDirectory() ? walk(join(dir, name)) : [join(dir, name)]))
  return {
    name: 'pwa-service-worker',
    apply: 'build',
    configResolved(config) {
      root = config.root
      outDir = resolve(config.root, config.build.outDir)
    },
    closeBundle() {
      const files = walk(outDir)
        .map((f) => relative(outDir, f).split(sep).join('/'))
        .filter((f) => !SKIP.some((re) => re.test(f)))
        .sort()
      const hash = createHash('sha256')
      for (const f of files) hash.update(f).update(readFileSync(join(outDir, f)))
      const version = hash.digest('hex').slice(0, 12)
      const list = ['./', ...files.map((f) => `./${f}`)]
      const template = readFileSync(resolve(root, 'src/pwa/sw-template.js'), 'utf8')
      const sw = template.replace("const VERSION = '__CACHE_VERSION__'", `const VERSION = ${JSON.stringify(version)}`).replace('const PRECACHE_URLS = __PRECACHE_LIST__', `const PRECACHE_URLS = ${JSON.stringify(list, null, 2)}`)
      writeFileSync(join(outDir, 'sw.js'), sw)
      const kb = files.reduce((t, f) => t + statSync(join(outDir, f)).size, 0) / 1024
      console.log(`\n[pwa] sw.js gerado: ${files.length} arquivos guardados para uso off-line (${(kb / 1024).toFixed(1)} MB), versão ${version}`)
    },
  }
}

/* ==========================================================================
   CONFIGURAÇÃO DO VITE (ferramenta que roda o site em desenvolvimento e gera
   a versão final na pasta dist/)

   Comandos (package.json):
   - npm run dev      → servidor local com recarga automática (http://localhost:5173)
   - npm run build    → gera dist/ (é o que o GitHub Actions publica)
   - npm run preview  → serve o dist/ localmente para testar a versão final

   Onde mexer:
   - base: prefixo dos caminhos no HTML final. './' = relativo, funciona em
     qualquer endereço (usuario.github.io/repo/ ou domínio próprio).
   - assetsInlineLimit: 0 mantém TODAS as imagens como arquivos separados
     (em vez de embutir as pequenas no JS) → melhor cache no navegador.
   - chunkSizeWarningLimit: tamanho (kB) a partir do qual o build avisa que um
     arquivo JS está grande; three.js sozinho passa de 500 kB, então subimos para 1500.
   ========================================================================== */
export default defineConfig({
  // Caminhos relativos: funciona em usuario.github.io/qualquer-nome-de-repo/
  base: './',
  // PWA: gera dist/sw.js com a lista de arquivos do jogo para funcionar off-line (ver o plugin acima)
  plugins: [pwaServiceWorker()],
  build: {
    outDir: 'dist', // pasta de saída do build
    assetsInlineLimit: 0, // recortes sempre como arquivos separados (melhor cache)
    chunkSizeWarningLimit: 1500, // three.js é grande, é esperado
  },
})
