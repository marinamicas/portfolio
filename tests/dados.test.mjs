/* ==========================================================================
   TESTE DOS DADOS (roda no Node, sem navegador): node tests/dados.test.mjs

   Confere os arquivos de dados que alimentam o jogo (src/data/experiencias.js e formacoes.js),
   para um erro de digitação ao adicionar ou editar um recorte aparecer AQUI, com uma mensagem
   clara, e não como um cartão quebrado no jogo:
   - as 3 ruas de Experiências têm exatamente 17 (UX/UI Design), 5 (Desenvolvimento) e 22 (Diversos);
   - ids únicos e sem espaços/acentos; datas no formato certo; títulos e textos preenchidos;
   - cada capa existe em src/assets/covers/ (e nenhuma capa está sobrando);
   - cada formação tem o PDF do diploma ligado (links → './docs/diplomas/...pdf') e o arquivo existe em public/;
   - links dos botões e dos textos têm endereço válido e os atalhos [..](#/saiba-mais/id) apontam para ids que existem;
   - arquivos locais ligados por botões (./docs/...) existem em public/ e nenhum passa de 95 MB (limite do GitHub: 100 MB);
     arquivo sobrando em public/docs/experiencias/ e link que ainda aponta para o Google Drive/Docs viram AVISOS (⚠);
   - LINKEDIN: todo link do LinkedIn (completo ou curto, lnkd.in), nos botões e dentro dos textos, abre no cartão
     "Copiar link" do visualizador e não num quadro que o LinkedIn recusa (regras em src/utils/hosts.js);
   - ORDEM: o `sort` bate com a data escrita em `date`; cada rua fica em ordem cronológica decrescente
     (do mais recente, perto da bifurcação, ao mais antigo, no fim da rua) e a lista única de Experiências
     (as três ruas juntas, usada no inventário e no resumo) também;
   - "related" aponta para recortes que existem;
   - a 1ª etiqueta é a categoria da rua; nenhuma etiqueta fica fora dos grupos de src/data/tags.js.
   Sai com código 1 se algo estiver errado (usado também pelo GitHub Actions).
   ========================================================================== */
import fs from 'node:fs'
import { EXPERIENCES } from '../src/data/experiencias.js'
import { FORMATIONS } from '../src/data/formacoes.js'
import { ITEMS, STREETS, itemsOfStreet, mostRecentFirst } from '../src/data/level.js'
import { buildTagIndex } from '../src/utils/tagIndex.js'
import { isSafeUrl } from '../src/utils/richText.js'
import { blocksIframe, displayHost } from '../src/utils/hosts.js'

const problems = []
const warn = []
const fail = (msg) => problems.push(msg)

const EXPECTED = { design: 17, desenvolvimento: 5, diversos: 22 }
const CATEGORY = { design: 'UX/UI Design', desenvolvimento: 'Desenvolvimento', diversos: 'Diversos', formacoes: 'Formações' }

// 1) contagem de recortes por rua (regra do projeto)
for (const [group, n] of Object.entries(EXPECTED)) {
  const got = EXPERIENCES.filter((e) => e.group === group).length
  if (got !== n) fail(`rua "${group}": esperado ${n} recortes, encontrado ${got}`)
}
for (const e of EXPERIENCES) if (!EXPECTED[e.group]) fail(`${e.id}: grupo "${e.group}" não existe (use design, desenvolvimento ou diversos)`)
if (FORMATIONS.some((f) => f.group !== 'formacoes')) fail('toda formação precisa de group: "formacoes"')

/**
 * Lê a data FINAL escrita em `date` e devolve o início esperado do `sort`:
 * "04 a 07/08/26" → "2026-08-07" · "07/24" → "2024-07" · "2022" → "2022" · "2003 – 2009" → "2009".
 * Devolve '' se o texto não segue nenhum desses formatos (aí nada é conferido).
 * @param {string} date texto de `date`
 * @returns {string}
 */
function sortDoTexto(date = '') {
  const completa = [...date.matchAll(/(\d{2})\/(\d{2})\/(\d{2})(?!\d)/g)].at(-1)
  if (completa) return `20${completa[3]}-${completa[2]}-${completa[1]}`
  const mesAno = /(?:^|\s)(\d{2})\/(\d{2})\s*$/.exec(date)
  if (mesAno) return `20${mesAno[2]}-${mesAno[1]}`
  return [...date.matchAll(/\b(\d{4})\b/g)].at(-1)?.[1] ?? ''
}

const all = [...EXPERIENCES, ...FORMATIONS]
const ids = new Set(all.map((e) => e.id))
const covers = new Set(fs.readdirSync(new URL('../src/assets/covers/', import.meta.url)))
const usedCovers = new Set()
/** Arquivos de public/ ligados por botões (para avisar de PDFs sem uso). */
const usedFiles = new Set()

for (const e of all) {
  const at = `${e.id || '(sem id)'}`
  if (!/^[a-z0-9-]+$/.test(e.id ?? '')) fail(`${at}: id deve ter só letras minúsculas sem acento, números e hífen`)
  if (all.filter((o) => o.id === e.id).length > 1) fail(`${at}: id repetido`)
  if (!e.title?.trim()) fail(`${at}: falta o título`)
  if (!e.date?.trim()) fail(`${at}: falta a data`)
  if (!/^\d{4}-\d{2}-\d{2}$/.test(e.sort ?? '')) fail(`${at}: "sort" deve ser AAAA-MM-DD`)
  else {
    // o `sort` decide a ordem na rua: precisa bater com a data que aparece no cartão (a data FINAL, nos períodos)
    const esperado = sortDoTexto(e.date)
    if (esperado && !e.sort.startsWith(esperado)) fail(`${at}: "sort" (${e.sort}) não bate com a data "${e.date}" (esperado começar com ${esperado})`)
  }
  if (!e.paragraphs?.length || e.paragraphs.some((p) => !p.trim())) fail(`${at}: falta o texto (paragraphs)`)
  if (!Array.isArray(e.tags) || e.tags.length < 3) fail(`${at}: precisa de pelo menos 3 etiquetas`)
  else if (e.tags[0] !== CATEGORY[e.group]) fail(`${at}: a 1ª etiqueta deve ser "${CATEGORY[e.group]}" (a categoria da rua)`)
  if (e.tags && new Set(e.tags.map((t) => t.toLowerCase())).size !== e.tags.length) fail(`${at}: etiqueta repetida`)
  if (e.group !== 'formacoes') {
    if (!e.cover) fail(`${at}: falta a capa (cover)`)
    else if (!covers.has(e.cover)) fail(`${at}: a capa "${e.cover}" não existe em src/assets/covers/`)
    else usedCovers.add(e.cover)
  } else if (e.cover) {
    // formação com capa (a imagem do diploma no slide); sem capa o jogo desenha um emblema com `emblem`
    if (!covers.has(e.cover)) fail(`${at}: a capa "${e.cover}" não existe em src/assets/covers/`)
    else usedCovers.add(e.cover)
  } else if (!e.emblem?.trim()) fail(`${at}: formação sem capa precisa do texto do emblema (campo emblem)`)
  for (const l of e.links ?? []) {
    if (!l.label?.trim()) fail(`${at}: botão de link sem texto`)
    if (!isSafeUrl(l.url)) fail(`${at}: endereço de link inválido: ${l.url}`)
    // arquivo do próprio site (ex.: './docs/diplomas/x.pdf'): precisa existir em public/
    else if (/^\.\//.test(l.url)) {
      if (!fs.existsSync(new URL(`../public/${l.url.slice(2)}`, import.meta.url))) fail(`${at}: o arquivo do link não existe em public/: ${l.url}`)
      else usedFiles.add(l.url.slice(2))
    }
  }
  // cada formação precisa do PDF do diploma/certificado ligado ao curso
  if (e.group === 'formacoes' && !(e.links ?? []).some((l) => /^\.\/docs\/diplomas\/[^/]+\.pdf$/i.test(l.url))) fail(`${at}: falta o botão do diploma em PDF (links → './docs/diplomas/arquivo.pdf')`)
  for (const r of e.related ?? []) if (!ids.has(r)) fail(`${at}: "related" aponta para um id que não existe: ${r}`)
  for (const p of e.paragraphs ?? []) {
    for (const m of p.matchAll(/\[([^\]]+)\]\(([^)\s]+)\)/g)) {
      if (!isSafeUrl(m[2])) fail(`${at}: link inválido no texto: ${m[2]}`)
      const inner = /^#\/saiba-mais\/(.+)$/.exec(m[2])
      if (inner && !ids.has(inner[1])) fail(`${at}: o atalho ${m[2]} aponta para um id que não existe`)
    }
  }
}
for (const c of covers) if (!usedCovers.has(c) && !c.startsWith('.')) warn.push(`capa sem uso: ${c}`)
const diplomasDir = new URL('../public/docs/diplomas/', import.meta.url)
if (fs.existsSync(diplomasDir)) for (const f of fs.readdirSync(diplomasDir)) if (!usedFiles.has(`docs/diplomas/${f}`)) warn.push(`diploma sem uso (nenhuma formação liga a ele): ${f}`)

// 1b) arquivos do site em public/docs/experiencias/: tamanho e arquivo sobrando
const experienciasDir = new URL('../public/docs/experiencias/', import.meta.url)
if (fs.existsSync(experienciasDir)) {
  for (const f of fs.readdirSync(experienciasDir)) {
    if (!usedFiles.has(`docs/experiencias/${f}`)) warn.push(`arquivo sem uso em public/docs/experiencias/ (nenhum botão liga a ele): ${f}`)
    const mb = fs.statSync(new URL(f, experienciasDir)).size / 1024 / 1024
    if (mb > 95) fail(`public/docs/experiencias/${f} tem ${mb.toFixed(0)} MB: o GitHub não aceita arquivo acima de 100 MB (use um link do YouTube "não listado")`)
  }
}

// 1c) botões que ainda apontam para o Google Drive/Docs (podem pedir permissão ao visitante): aviso, não erro
const noGoogle = all.flatMap((e) => (e.links ?? []).filter((l) => /^https?:\/\/(drive|docs)\.google\.com\//i.test(l.url)).map((l) => `${e.id} → "${l.label}"`))
if (noGoogle.length) warn.push(`${noGoogle.length} botão(ões) ainda apontam para o Google Drive/Docs (veja docs/LINKS-DO-GOOGLE-DRIVE.md): ${noGoogle.join('; ')}`)

// 1c2) LINKEDIN: o LinkedIn recusa ser exibido dentro de outra página ("A conexão com www.linkedin.com foi recusada").
//      Todo link dele, completo (linkedin.com) ou curto (lnkd.in/p/…), precisa cair no cartão "Copiar link" do visualizador.
let linksLinkedin = 0
for (const e of all) {
  const enderecos = [...(e.links ?? []).map((l) => l.url), ...(e.paragraphs ?? []).flatMap((p) => [...p.matchAll(/\]\((https?:[^)\s]+)\)/g)].map((m) => m[1]))]
  for (const url of enderecos) {
    if (!/^https?:/i.test(url)) continue
    let host
    try {
      host = new URL(url).hostname.replace(/^www\./, '')
    } catch {
      continue // endereço inválido: já acusado acima
    }
    if (host !== 'lnkd.in' && !host.endsWith('linkedin.com')) continue
    linksLinkedin++
    if (!blocksIframe(host)) fail(`${e.id}: o link do LinkedIn ${url} abriria num quadro que o LinkedIn recusa (acrescente "${host}" em NO_IFRAME_HOSTS, src/utils/hosts.js)`)
  }
}
if (displayHost('lnkd.in') !== 'linkedin.com') fail('o cartão de um link curto lnkd.in deveria mostrar "linkedin.com" (HOST_ALIASES em src/utils/hosts.js)')
if (linksLinkedin === 0) warn.push('nenhum link do LinkedIn encontrado nos dados (o teste de LinkedIn não conferiu nada)')

// 1d) ORDEM CRONOLÓGICA DECRESCENTE: em cada rua, o recorte seguinte nunca é mais novo que o anterior
for (const g of Object.keys(CATEGORY)) {
  const rua = itemsOfStreet(g)
  const dados = all.filter((e) => e.group === g)
  if (rua.length !== dados.length) fail(`rua "${g}": ${dados.length} registros nos dados, mas ${rua.length} recortes no mapa`)
  for (let i = 1; i < rua.length; i++) {
    const [antes, depois] = [rua[i - 1], rua[i]]
    if (antes.sort < depois.sort) fail(`rua "${g}": "${depois.id}" (${depois.sort}) vem DEPOIS de "${antes.id}" (${antes.sort}), mas é mais recente`)
    // em datas iguais, vale a ordem dos slides do PDF (número menor primeiro)
    else if (antes.sort === depois.sort && (antes.slide ?? 0) > (depois.slide ?? 0)) fail(`rua "${g}": datas iguais, mas o slide ${depois.slide} ("${depois.id}") vem depois do ${antes.slide} ("${antes.id}")`)
    // e o mais recente fica mais perto da bifurcação (z maior = mais perto do início)
    if (!(antes.position[1] > depois.position[1])) fail(`rua "${g}": "${antes.id}" deveria ficar mais perto da bifurcação que "${depois.id}"`)
  }
  if (rua.length) {
    const maisRecente = dados.map((e) => e.sort).sort().at(-1)
    const maisAntigo = dados.map((e) => e.sort).sort()[0]
    if (rua[0].sort !== maisRecente) fail(`rua "${g}": o 1º recorte (perto da bifurcação) deve ser o mais recente (${maisRecente}), mas é ${rua[0].sort}`)
    if (rua.at(-1).sort !== maisAntigo) fail(`rua "${g}": o último recorte (fim da rua) deve ser o mais antigo (${maisAntigo}), mas é ${rua.at(-1).sort}`)
  }
}
// lista única de Experiências (inventário e resumo): as três ruas juntas, do mais recente ao mais antigo, depois as Formações
const ordemDaLista = ITEMS.map((i) => i.section).join(',')
if (!/^intro(,experiencias)+(,formacoes)+$/.test(ordemDaLista)) fail(`ITEMS deveria listar a apresentação, depois as experiências e depois as formações, mas a ordem das listas é: ${ordemDaLista.slice(0, 120)}…`)
for (const lista of ['experiencias', 'formacoes']) {
  const itens = ITEMS.filter((i) => i.section === lista)
  for (let i = 1; i < itens.length; i++) {
    if (itens[i - 1].sort < itens[i].sort) fail(`lista "${lista}": "${itens[i].id}" (${itens[i].sort}) vem depois de "${itens[i - 1].id}" (${itens[i - 1].sort}), mas é mais recente`)
  }
}
if (ITEMS.filter((i) => i.kind === 'experiencia').some((i) => !i.streetLabel)) fail('toda experiência precisa do nome da rua (streetLabel) para a lista única')

// o comparador usado pela busca por tags (lista única, misturando as ruas) também precisa ser decrescente
const mistura = [...ITEMS].filter((i) => i.kind !== 'intro').sort(mostRecentFirst)
for (let i = 1; i < mistura.length; i++) if (mistura[i - 1].sort < mistura[i].sort) fail(`mostRecentFirst: "${mistura[i].id}" (${mistura[i].sort}) ficou depois de "${mistura[i - 1].id}" (${mistura[i - 1].sort})`)

// 2) etiquetas fora dos grupos (funcionam, mas ficam em "Outras")
const outras = buildTagIndex(ITEMS).groups.find((g) => g.id === 'outras')
if (outras) warn.push(`etiquetas no grupo "Outras" (acrescente em src/data/tags.js): ${outras.tags.map((t) => t.name).join(', ')}`)

// 3) o mapa tem uma rua para cada grupo e cada recorte tem posição
for (const g of Object.keys(CATEGORY)) if (!STREETS[g]) fail(`falta a rua "${g}" em STREETS (src/data/level.js)`)
const positions = new Set()
for (const it of ITEMS) {
  const key = it.position.join(',')
  if (positions.has(key)) fail(`${it.id}: dois recortes na mesma posição (${key})`)
  positions.add(key)
}

console.log(`${all.length} recortes (${EXPERIENCES.length} experiências + ${FORMATIONS.length} formações) · ${covers.size} capas · ${ITEMS.length} itens no jogo`)
for (const w of warn) console.log(`⚠ ${w}`)
if (problems.length) {
  console.log(`\n✗ ${problems.length} problema(s):`)
  for (const p of problems) console.log(`  - ${p}`)
  process.exit(1)
}
console.log('✓ Dados válidos')
