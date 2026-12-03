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
   - "related" aponta para recortes que existem;
   - a 1ª etiqueta é a categoria da rua; nenhuma etiqueta fica fora dos grupos de src/data/tags.js.
   Sai com código 1 se algo estiver errado (usado também pelo GitHub Actions).
   ========================================================================== */
import fs from 'node:fs'
import { EXPERIENCES } from '../src/data/experiencias.js'
import { FORMATIONS } from '../src/data/formacoes.js'
import { ITEMS, STREETS } from '../src/data/level.js'
import { buildTagIndex } from '../src/utils/tagIndex.js'
import { isSafeUrl } from '../src/utils/richText.js'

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
