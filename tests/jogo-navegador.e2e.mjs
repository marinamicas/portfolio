/* ==========================================================================
   TESTE NO NAVEGADOR DE VERDADE (Playwright + Chromium): jogo completo, do começo ao "Saiba Mais".

   Quem roda: o GitHub Actions (.github/workflows/verificar-build.yml). Não precisa rodar no seu
   computador. Se quiser mesmo assim (com Node, o servidor de desenvolvimento rodando e o
   Playwright instalado):
       npm run dev                                   # num terminal
       URL=http://localhost:5173/ node tests/jogo-navegador.e2e.mjs   # em outro

   O que confere, nesta ordem:
    1. a página abre sem erros no console e a janela "Como jogar" aparece;
    2. dá para começar e a bike anda com o teclado;
    3. a janela "Buscar tags" mostra os recortes da etiqueta escolhida (conta igual à dos dados);
    4. o piloto automático explode TODOS os recortes da etiqueta e NENHUM outro, sem perder vidas;
    5. depois da explosão aparece o botão "Saiba Mais" e a página abre com capa, título, etiquetas, texto;
       o endereço muda para #/saiba-mais/<id>, Esc e o botão "voltar" fecham;
    6. clicar numa etiqueta da página volta para a busca já com ela marcada;
    7. a rua das Formações funciona do mesmo jeito (3 recortes) e cada uma abre com a capa e o PDF do diploma;
    8. o Inventário e o resumo listam as Experiências das três ruas JUNTAS, do mais recente ao mais antigo (com a rua
       em cada item), e depois as Formações; o botão "Emitir resumo" gera o resumo do que foi conquistado: números certos,
       um item por recorte conquistado, copiar e baixar (.txt) funcionam e "← Inventário" volta à lista;
    9. abrir o link direto  #/saiba-mais/<id>  mostra a página logo de cara;
   10. ORDEM: a lista da busca por tags e os botões ← / → do "Saiba Mais" seguem a ordem cronológica
       decrescente (do mais recente ao mais antigo);
   11. arquivos do próprio site abrem no visualizador: vídeo (.mp4), áudio (.mp3) e imagem (.jpg) com o player
       certo, o arquivo é servido pelo site e a música de fundo é avisada para pausar (evento portfolio:media);
   12. um link curto do LinkedIn (lnkd.in) abre o cartão "Copiar link" e NÃO um quadro (o LinkedIn recusa ser exibido dentro do jogo).
       (Conforme o Chromium do teste, H.264/AAC pode não decodificar: o teste confere o player e o arquivo servido, não o som nem o movimento do vídeo.)
   No fim imprime números úteis (quadros por segundo, tempo, posição) e uma foto pequena da tela
   entre os marcadores ===FOTO=== (base64), para dar para ver o resultado pelo log do Actions.

   Variáveis: URL (padrão http://localhost:5173/), FOTOS=0 para não imprimir as fotos.
   Sai com código 1 se algo falhar.
   ========================================================================== */
import fs from 'node:fs'
import { chromium } from 'playwright'
import { EXPERIENCES } from '../src/data/experiencias.js'
import { FORMATIONS } from '../src/data/formacoes.js'
import { ITEMS, itemsOfStreet, mostRecentFirst } from '../src/data/level.js'
import { buildTagIndex, matchItems, normalize } from '../src/utils/tagIndex.js'

const URL_BASE = process.env.URL ?? 'http://localhost:5173/'
const FOTOS = process.env.FOTOS !== '0'
/** Tempo máximo (ms) para o piloto automático terminar uma rota (o WebGL por software é lento). */
const ROUTE_TIMEOUT = 12 * 60 * 1000

const index = buildTagIndex(ITEMS)
const idsOf = (tag) => [...matchItems(index, new Set([normalize(tag)]), 'or')].sort()
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))

const report = []
const log = (msg) => console.log(msg)
const ok = (name, extra = '') => {
  report.push({ name, ok: true })
  log(`  ✓ ${name}${extra ? ` — ${extra}` : ''}`)
}
const assert = (cond, name, extra = '') => {
  if (!cond) throw new Error(`${name}${extra ? ` — ${extra}` : ''}`)
  ok(name, extra)
}

/** Mensagens do console que não indicam defeito do jogo (ambiente de teste sem GPU, sem internet). */
const IGNORE = [/GPU stall/i, /swiftshader/i, /WebGL.*(performance|deprecated)/i, /Failed to load resource/i, /net::ERR/i, /favicon/i, /AudioContext|autoplay|play\(\)/i, /Automatic fallback to software WebGL/i, /DEMUXER_ERROR|PIPELINE_ERROR|no supported sources/i] // os 3 últimos: avisos de codec, caso o Chromium de teste não decodifique H.264/AAC
const consoleProblems = []

/** Imprime uma foto pequena (JPEG em base64) entre marcadores, para o log do Actions. */
async function foto(page, rotulo) {
  if (!FOTOS) return
  try {
    const buf = await page.screenshot({ type: 'jpeg', quality: 45 })
    log(`===FOTO ${rotulo}===\n${buf.toString('base64')}\n===FIM-FOTO===`)
    fs.mkdirSync('test-results', { recursive: true })
    fs.writeFileSync(`test-results/${rotulo}.jpg`, buf)
  } catch (e) {
    log(`(sem foto "${rotulo}": ${e.message})`)
  }
}

/** Estado do piloto automático lido de dentro da página (mesmo módulo que o jogo usa). */
const rota = (page) =>
  page.evaluate(async () => {
    const m = await import('/src/world/autopilot.js')
    return { ...m.routeState }
  })
const jogo = (page) =>
  page.evaluate(() => ({
    collected: [...window.__game.state.collected],
    lives: window.__game.state.lives,
    x: +window.__game.bike.body.position.x.toFixed(1),
    z: +window.__game.bike.body.position.z.toFixed(1),
    locked: window.__game.bike.locked,
  }))

/**
 * Espera o piloto automático terminar a rota, mostrando o andamento a cada ~15 s.
 * @returns {Promise<object>} estado final do jogo
 */
async function esperarRota(page, rotulo) {
  const t0 = Date.now()
  let ultimo = 0
  for (;;) {
    const [g, r] = await Promise.all([jogo(page), rota(page)])
    if (Date.now() - ultimo > 15000) {
      ultimo = Date.now()
      log(`    … ${rotulo}: ${Math.round((Date.now() - t0) / 1000)} s · bike (${g.x}, ${g.z}) · restam ${r.remaining}/${r.total} · piloto ${r.active ? (r.paused ? 'pausado' : 'ligado') : 'desligado'} · vidas ${g.lives}`)
    }
    if (!r.active) return { ...g, route: r }
    if (Date.now() - t0 > ROUTE_TIMEOUT) {
      await foto(page, `timeout-${rotulo}`)
      throw new Error(`${rotulo}: o piloto automático não terminou em ${ROUTE_TIMEOUT / 60000} min (bike em ${g.x}, ${g.z}; restam ${r.remaining}/${r.total})`)
    }
    await sleep(1000)
  }
}

/** Abre a busca, escolhe só a etiqueta indicada e confere a contagem mostrada. */
async function buscarEtiqueta(page, etiqueta) {
  const esperados = idsOf(etiqueta)
  if (await page.locator('#modal:not(.hidden)').count()) {
    await page.keyboard.press('Escape') // uma janela ainda aberta (ex.: a busca do passo anterior)
    await page.waitForSelector('#modal.hidden', { state: 'attached' })
  }
  await page.click('#btn-search')
  await page.waitForSelector('.search-ui')
  if (await page.locator('[data-search-clear]:not([disabled])').count()) await page.click('[data-search-clear]') // tira a escolha anterior
  await page.click(`.search-ui .chip[data-key="${normalize(etiqueta)}"]`)
  const resumo = await page.locator('.search-summary').innerText()
  const encontrados = Number(/^(\d+)/.exec(resumo)?.[1] ?? 0)
  assert(encontrados === esperados.length, `busca "${etiqueta}" mostra ${esperados.length} recortes`, resumo)
  // a lista de resultados vem em ordem cronológica decrescente, mesmo misturando ruas (textContent: o CSS usa MAIÚSCULAS)
  const emOrdem = ITEMS.filter((i) => esperados.includes(i.id)).sort(mostRecentFirst).map((i) => i.short)
  const mostrados = await page.locator('.search-results li strong').allTextContents()
  assert(JSON.stringify(mostrados) === JSON.stringify(emOrdem), `a lista da busca "${etiqueta}" vem do mais recente ao mais antigo`, mostrados.join(' | '))
  return esperados
}

let browser
let code = 0
const inicio = Date.now()
try {
  log(`\nTeste no navegador — ${URL_BASE}\n`)
  browser = await chromium.launch({
    args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--enable-webgl', '--autoplay-policy=no-user-gesture-required'],
  })
  const ctx = await browser.newContext({ viewport: { width: 800, height: 450 }, deviceScaleFactor: 1 })
  const page = await ctx.newPage()
  page.on('pageerror', (e) => consoleProblems.push(`erro na página: ${e.message}`))
  page.on('console', (m) => {
    if (!['error', 'warning'].includes(m.type())) return
    const t = m.text()
    if (IGNORE.some((re) => re.test(t))) return
    consoleProblems.push(`${m.type()}: ${t}`)
  })

  /* 1) Abre e chega na janela "Como jogar" */
  log('1) Abertura')
  await page.goto(URL_BASE, { waitUntil: 'domcontentloaded' })
  await page.waitForFunction(() => window.__game, null, { timeout: 120000 })
  await page.waitForSelector('[data-onboarding="start"]', { state: 'visible', timeout: 240000 })
  ok('página carregou e a janela "Como jogar" apareceu', `${Math.round((Date.now() - inicio) / 1000)} s`)
  await foto(page, '1-onboarding')

  /* 2) Começa e anda com o teclado */
  log('2) Jogo e teclado')
  await page.click('[data-onboarding="start"]')
  await page.waitForFunction(() => !window.__game.bike.locked, null, { timeout: 60000 })
  const fps = await page.evaluate(
    () =>
      new Promise((resolve) => {
        let n = 0
        const t0 = performance.now()
        const f = () => {
          n++
          performance.now() - t0 < 3000 ? requestAnimationFrame(f) : resolve(+(n / 3).toFixed(1))
        }
        f()
      }),
  )
  log(`    quadros por segundo neste teste (WebGL por software): ${fps}`)
  const z0 = (await jogo(page)).z
  await page.keyboard.down('ArrowUp')
  await page.waitForFunction((z) => window.__game.bike.body.position.z < z - 3, z0, { timeout: 90000 })
  await page.keyboard.up('ArrowUp')
  assert((await jogo(page)).collected.length === 0, 'a bike andou com a seta ↑ sem coletar nada sem querer')

  /* 3-4) Busca por etiqueta + piloto automático (Desenvolvimento: 5 recortes) */
  log('3) Busca por tags')
  const dev = await buscarEtiqueta(page, 'Desenvolvimento')
  assert(dev.length >= 5, 'a etiqueta Desenvolvimento reúne pelo menos os 5 recortes da rua')
  const vidas0 = (await jogo(page)).lives
  await page.click('[data-search-go]')
  await page.waitForSelector('#modal.hidden', { state: 'attached' })
  assert(await page.locator('#route-bar:not(.hidden)').count(), 'barra da rota apareceu')
  assert((await rota(page)).active, 'piloto automático ligado')
  log('4) Piloto automático (Desenvolvimento)')
  let g = await esperarRota(page, 'Desenvolvimento')
  const coletados = g.collected.filter((id) => ITEMS.find((i) => i.id === id)?.kind !== 'intro')
  const faltando = dev.filter((id) => !g.collected.includes(id))
  const sobrando = coletados.filter((id) => !dev.includes(id))
  assert(faltando.length === 0, `o piloto explodiu todos os ${dev.length} recortes da etiqueta`, faltando.join(', '))
  assert(sobrando.length === 0, 'o piloto não explodiu nenhum recorte fora da etiqueta', sobrando.join(', '))
  assert(g.lives >= vidas0, 'o piloto não perdeu vidas (recortes ainda devolvem vida)', `${g.lives} vidas`)
  assert(g.route.remaining === 0, 'a rota terminou sem alvos pendentes')
  await foto(page, '4-depois-da-rota')

  /* 5) "Saiba Mais" */
  log('5) Saiba Mais')
  const alvo = dev[0]
  const dados = EXPERIENCES.find((e) => e.id === alvo)
  const pinBtn = page.locator(`.pin a[data-detail="${alvo}"]`)
  assert((await pinBtn.count()) === 1, 'a janela do recorte explodido tem o botão "Saiba Mais"')
  await pinBtn.evaluate((el) => el.click())
  await page.waitForSelector('.detail:not(.hidden) h1')
  // (o CSS deixa o título em MAIÚSCULAS: compara o texto real, textContent, e não o exibido, innerText)
  assert((await page.locator('.detail h1').textContent()) === dados.title, 'a página mostra o título do slide', dados.title)
  assert(new URL(page.url()).hash === `#/saiba-mais/${alvo}`, 'o endereço mudou para #/saiba-mais/<id>')
  await page.waitForFunction(() => {
    const i = document.querySelector('.detail-media img')
    return i && i.complete && i.naturalWidth > 0
  })
  ok('a capa (imagem da esquerda do slide) carregou')
  // a imagem usa decoding="async": espera ela ser decodificada e desenhada antes da foto (senão a foto sai com o quadro vazio)
  await page.evaluate(() => document.querySelector('.detail-media img').decode())
  await page.waitForTimeout(600)
  const chips = await page.locator('.detail-tags .chip').allInnerTexts()
  assert(chips.length === dados.tags.length, `a página mostra todas as ${dados.tags.length} etiquetas`)
  const paras = await page.locator('.detail-body p').count()
  assert(paras === dados.paragraphs.length, `a página mostra todos os ${dados.paragraphs.length} parágrafos`)
  assert((await page.locator('.detail .actions a.btn[data-link-id]').count()) === dados.links.length, `a página mostra os ${dados.links.length} botões de link`)
  assert(await page.evaluate(() => document.querySelector('.detail').getBoundingClientRect().width >= innerWidth - 1), 'a página ocupa a tela toda')
  await foto(page, '5-saiba-mais')
  await page.keyboard.press('Escape')
  await page.waitForSelector('.detail.hidden', { state: 'attached' })
  assert(new URL(page.url()).hash === '', 'Esc fecha a página e limpa o endereço')
  await pinBtn.evaluate((el) => el.click())
  await page.waitForSelector('.detail:not(.hidden)')
  await page.goBack()
  await page.waitForSelector('.detail.hidden', { state: 'attached' })
  ok('o botão "voltar" do navegador fecha a página')
  const v = await jogo(page)
  assert(!v.locked, 'o jogo continua livre depois de fechar a página')

  /* 6) Etiqueta da página → busca */
  log('6) Etiqueta clicável')
  await pinBtn.evaluate((el) => el.click())
  await page.waitForSelector('.detail:not(.hidden)')
  const etiqueta = dados.tags[1]
  await page.locator(`.detail-tags .chip[data-tag="${etiqueta}"]`).click()
  await page.waitForSelector('.search-ui .search-selected .chip.on')
  assert((await page.locator('.search-ui .search-selected .chip.on').count()) === 1, `clicar em "${etiqueta}" abre a busca com ela marcada`)

  /* 7) Formações */
  log('7) Rua das Formações')
  const form = await buscarEtiqueta(page, 'Formações')
  assert(form.length === FORMATIONS.length, `a etiqueta Formações reúne os ${FORMATIONS.length} recortes`)
  await page.click('[data-search-go]')
  await page.waitForSelector('#modal.hidden', { state: 'attached' })
  g = await esperarRota(page, 'Formações')
  assert(form.every((id) => g.collected.includes(id)), 'o piloto explodiu as formações')
  assert(g.lives >= vidas0, 'sem perder vidas na rua das Formações', `${g.lives} vidas`)
  const idF = form[0]
  await page.locator(`.pin a[data-detail="${idF}"]`).evaluate((el) => el.click())
  await page.waitForSelector('.detail:not(.hidden) h1')
  const dadosF = FORMATIONS.find((f) => f.id === idF)
  await page.waitForFunction(() => {
    const i = document.querySelector('.detail-media img')
    return i && i.complete && i.naturalWidth > 0
  })
  ok('a página da formação mostra a capa (a imagem do diploma no slide)')
  const diploma = page.locator('.detail .actions a.btn[data-link-id]', { hasText: /PDF/ })
  assert((await diploma.count()) === 1, 'a página da formação tem o botão do diploma/certificado em PDF')
  const resp = await page.request.get(new URL(await diploma.getAttribute('href'), page.url()).href)
  assert(resp.ok() && /pdf/i.test(resp.headers()['content-type'] ?? ''), 'o PDF do diploma é servido pelo site', `${resp.status()} ${resp.headers()['content-type']}`)
  assert((await page.locator('.detail .actions a.btn[data-link-id]').count()) === dadosF.links.length, `a página da formação mostra os ${dadosF.links.length} botões de link`)
  await page.evaluate(() => document.querySelector('.detail-media img').decode())
  await page.waitForTimeout(600)
  await foto(page, '7-formacao')
  await page.keyboard.press('Escape')

  /* 8) Resumo do inventário ("Emitir resumo") */
  log('8) Resumo do inventário')
  await page.waitForSelector('#modal.hidden', { state: 'attached' })
  const gR = await jogo(page)
  const comPagina = gR.collected.filter((id) => ITEMS.find((i) => i.id === id)?.kind !== 'intro').length
  await page.click('#btn-inventory')
  await page.waitForSelector('.inventory')
  const ordemEsperada = ITEMS.filter((i) => gR.collected.includes(i.id)).map((i) => i.id) // ITEMS = apresentação, experiências juntas (mais recente primeiro), formações
  assert((await page.locator('.inventory .group-title').allTextContents()).join('|') === 'Apresentação|Experiências|Formações', 'o Inventário tem 3 listas: Apresentação, Experiências e Formações')
  assert(JSON.stringify(await page.locator('.inventory [data-travel]').evaluateAll((els) => els.map((e) => e.dataset.travel))) === JSON.stringify(ordemEsperada), 'os recortes conquistados aparecem na ordem do mais recente ao mais antigo', ordemEsperada.join(', '))
  assert((await page.locator('.inventory li.got small', { hasText: /Desenvolvimento|UX\/UI Design|Diversos/ }).count()) === gR.collected.filter((id) => ITEMS.find((i) => i.id === id)?.kind === 'experiencia').length, 'cada experiência mostra a rua ao lado da data')
  assert((await page.locator('.modal [data-action="summary"]').count()) === 1, 'o Inventário tem o botão "Emitir resumo"')
  await page.click('[data-action="summary"]')
  await page.waitForSelector('.summary-card .summary-lead')
  const lead = await page.locator('.summary-lead').textContent()
  assert(lead.includes(`${gR.collected.length} de ${ITEMS.length} recortes`), 'o resumo traz a quantidade conquistada', lead)
  assert((await page.locator('.summary-list li').count()) === gR.collected.length, 'o resumo lista um item por recorte conquistado', `${gR.collected.length} itens`)
  assert((await page.locator('.summary-more[data-detail]').count()) === comPagina, 'cada item com página tem o atalho "Saiba Mais"')
  const secoes = await page.locator('.summary-group h3').evaluateAll((els) => els.map((e) => e.firstChild.textContent.trim()))
  assert(secoes.join('|') === 'Apresentação|Experiências|Formações', 'o resumo tem as listas Apresentação, Experiências e Formações', secoes.join('|'))
  assert(/^Por rua: Desenvolvimento \d+\/5 · UX\/UI Design \d+\/17 · Diversos \d+\/22$/.test((await page.locator('.summary-streets').textContent()).trim()), 'a lista de Experiências mostra o número de cada rua')
  const idsResumo = await page.locator('.summary-more[data-detail]').evaluateAll((els) => els.map((e) => e.dataset.detail))
  assert(JSON.stringify(idsResumo) === JSON.stringify(ordemEsperada.filter((id) => id !== 'intro')), 'o resumo lista os recortes do mais recente ao mais antigo')
  assert((await page.locator('.summary-progress strong').textContent()) === `${Math.round((gR.collected.length / ITEMS.length) * 100)}%`, 'a porcentagem do resumo confere')
  await page.click('[data-summary="copy"]')
  await page.waitForFunction(() => /copiado|copiar/i.test(document.querySelector('#toast').textContent))
  ok('o botão "Copiar resumo" responde com um aviso')
  const [baixado] = await Promise.all([page.waitForEvent('download'), page.click('[data-summary="download"]')])
  assert(/^resumo-inventario-marina-micas-\d{4}-\d{2}-\d{2}\.txt$/.test(baixado.suggestedFilename()), 'o botão "Baixar (.txt)" baixa o arquivo do resumo', baixado.suggestedFilename())
  await foto(page, '8-resumo')
  await page.click('[data-action="inventory"]')
  await page.waitForSelector('.inventory')
  ok('"← Inventário" volta para a lista de recortes')
  await page.keyboard.press('Escape')
  await page.waitForSelector('#modal.hidden', { state: 'attached' })

  /* 9) Link direto */
  log('9) Link direto')
  const outra = await ctx.newPage()
  const idLink = EXPERIENCES[0].id
  await outra.goto(`${URL_BASE}#/saiba-mais/${idLink}`, { waitUntil: 'domcontentloaded' })
  await outra.waitForSelector('.detail:not(.hidden) h1', { timeout: 120000 })
  assert((await outra.locator('.detail h1').textContent()) === EXPERIENCES[0].title, 'abrir o link #/saiba-mais/<id> mostra a página direto')

  /* 10) Ordem cronológica decrescente nos botões ← / → da página "Saiba Mais" */
  log('10) Ordem cronológica decrescente')
  /** Troca a página aberta para outro recorte (o mesmo módulo que o jogo usa) e espera o título aparecer. */
  const abrirPagina = async (id) => {
    await outra.evaluate(async (i) => (await import('/src/ui/detail.js')).openDetail(i), id)
    const titulo = ITEMS.find((i) => i.id === id).title
    await outra.waitForFunction((t) => document.querySelector('.detail h1')?.textContent === t, titulo)
  }
  const rua = itemsOfStreet('design')
  const iMeio = Math.floor(rua.length / 2)
  await abrirPagina(rua[iMeio].id)
  const anterior = outra.locator('.detail-nav a[data-detail]', { hasText: '←' })
  const proximo = outra.locator('.detail-nav a[data-detail]', { hasText: '→' })
  assert((await anterior.getAttribute('data-detail')) === rua[iMeio - 1].id, '"←" leva ao recorte anterior da rua', rua[iMeio - 1].id)
  assert(rua[iMeio - 1].sort >= rua[iMeio].sort && (await anterior.getAttribute('title')) === 'Mais recente', '"←" é o mais RECENTE', `${rua[iMeio - 1].sort} ≥ ${rua[iMeio].sort}`)
  assert((await proximo.getAttribute('data-detail')) === rua[iMeio + 1].id, '"→" leva ao próximo recorte da rua', rua[iMeio + 1].id)
  assert(rua[iMeio + 1].sort <= rua[iMeio].sort && (await proximo.getAttribute('title')) === 'Mais antigo', '"→" é o mais ANTIGO', `${rua[iMeio + 1].sort} ≤ ${rua[iMeio].sort}`)
  await abrirPagina(rua[0].id)
  assert((await outra.locator('.detail-nav a', { hasText: '←' }).count()) === 0, 'o recorte mais recente da rua não tem "←"')
  await abrirPagina(rua.at(-1).id)
  assert((await outra.locator('.detail-nav a', { hasText: '→' }).count()) === 0, 'o recorte mais antigo da rua não tem "→"')

  /* 11) Arquivos do próprio site no visualizador (vídeo, áudio, imagem) */
  log('11) Arquivos do site no visualizador')
  await outra.evaluate(() => {
    window.__midia = []
    document.addEventListener('portfolio:media', (e) => window.__midia.push(Boolean(e.detail?.playing)))
  })
  const arquivos = [
    { id: 'ux-eu-em-pixar-num-video', ext: /\.mp4$/i, art: 'o', chave: 'video', nome: 'vídeo', seletor: '.viewer-video-box video', tipo: /^video\/mp4/, eventos: [true, false] },
    { id: 'div-letras-para-musicar', ext: /\.mp3$/i, art: 'o', chave: 'audio', nome: 'áudio', seletor: '.viewer-audio audio', tipo: /^audio\/mpeg/, eventos: [true, false] },
    { id: 'div-carta-de-recomendacao-anp', ext: /\.jpe?g$/i, art: 'a', chave: 'imagem', nome: 'imagem', seletor: '.viewer-image-box img', tipo: /^image\/jpeg/, eventos: [] },
  ]
  for (const a of arquivos) {
    await abrirPagina(a.id)
    const botao = EXPERIENCES.find((e) => e.id === a.id).links.find((l) => a.ext.test(l.url))
    assert(botao, `${a.id} tem um botão com ${a.nome} do próprio site`, botao?.url)
    await outra.evaluate(() => (window.__midia.length = 0))
    await outra.locator(`.detail a.btn[href="${botao.url}"]`).evaluate((el) => el.click())
    await outra.waitForSelector(`.viewer:not(.hidden) ${a.seletor}`, { timeout: 30000 })
    const src = await outra.locator(a.seletor).getAttribute('src')
    assert(src === new URL(botao.url, outra.url()).href, `${a.art} ${a.nome} abre no player do visualizador`, botao.url)
    const resp = await outra.request.get(src, { headers: { Range: 'bytes=0-1023' } })
    assert([200, 206].includes(resp.status()) && a.tipo.test(resp.headers()['content-type'] ?? ''), `o site serve ${a.art} ${a.nome}`, `${resp.status()} ${resp.headers()['content-type']}`)
    if (a.nome === 'imagem') await outra.waitForFunction((sel) => document.querySelector(sel)?.naturalWidth > 0, a.seletor)
    assert((await outra.locator('.viewer .viewer-hint a[download]').count()) === 1, `o visualizador tem o botão "Baixar" d${a.art} ${a.nome}`)
    await outra.waitForTimeout(500) // deixa o player desenhar o primeiro quadro antes da foto
    await foto(outra, `11-visualizador-${a.chave}`)
    await outra.locator('.viewer [data-viewer="close"]').evaluate((el) => el.click())
    await outra.waitForSelector('.viewer.hidden', { state: 'attached' })
    const eventos = await outra.evaluate(() => window.__midia)
    assert(JSON.stringify(eventos) === JSON.stringify(a.eventos), `música de fundo: ${a.eventos.length ? 'pausa ao abrir e volta ao fechar' : 'imagem não mexe na música'}`, JSON.stringify(eventos))
    await outra.waitForTimeout(400) // o "voltar" do histórico (fechar o visualizador) termina antes do próximo recorte
  }

  /* 12) Link curto do LinkedIn: cartão "Copiar link", sem iframe (o LinkedIn recusa o quadro) */
  log('12) Link do LinkedIn')
  const curto = EXPERIENCES.flatMap((e) => (e.links ?? []).map((l) => ({ id: e.id, ...l }))).find((l) => /^https:\/\/lnkd\.in\//.test(l.url))
  assert(curto, 'há um recorte com link curto do LinkedIn (lnkd.in)', curto?.url)
  await abrirPagina(curto.id)
  await outra.locator(`.detail a.btn[href="${curto.url}"]`).evaluate((el) => el.click())
  await outra.waitForSelector('.viewer:not(.hidden) .viewer-card', { timeout: 30000 })
  assert((await outra.locator('.viewer iframe').count()) === 0, 'o link lnkd.in não abre num quadro (iframe)')
  assert((await outra.locator('.viewer .viewer-card h2').textContent()) === 'linkedin.com', 'o cartão mostra o nome do site de destino', 'linkedin.com')
  assert((await outra.locator('.viewer .viewer-url').textContent()) === curto.url, 'o cartão mostra o link para copiar', curto.url)
  assert((await outra.locator('.viewer .viewer-card [data-viewer="copy"]').count()) === 1, 'o cartão tem o botão "Copiar" (além do "Copiar link" da barra do topo)')
  await foto(outra, '12-linkedin-cartao')
  await outra.locator('.viewer [data-viewer="close"]').first().evaluate((el) => el.click())
  await outra.waitForSelector('.viewer.hidden', { state: 'attached' })
  await outra.close()

  assert(consoleProblems.length === 0, 'nenhum erro no console durante todo o teste', consoleProblems.join(' | '))
} catch (e) {
  code = 1
  log(`\n  ✗ FALHOU: ${e.message}`)
  if (consoleProblems.length) log(`    console:\n      ${consoleProblems.join('\n      ')}`)
  try {
    const pages = browser?.contexts()[0]?.pages() ?? []
    if (pages[0]) await foto(pages[0], 'falha')
  } catch {
    /* sem foto */
  }
} finally {
  await browser?.close()
}
log(`\n${report.length} verificações ok em ${Math.round((Date.now() - inicio) / 1000)} s — ${code ? 'COM FALHA' : 'tudo certo'}`)
process.exit(code)
