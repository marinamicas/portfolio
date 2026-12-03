/* ==========================================================================
   RESUMO DO INVENTÁRIO — monta o texto do botão "Emitir resumo"

   Papel deste arquivo: transformar o que a pessoa já conquistou (os ids em `state.collected`
   e os "Saiba Mais" visitados em `state.links`) num RESUMO organizado:
   - quantos recortes foram conquistados, em porcentagem, por lista (Experiências, Formações) e por rua;
   - quais foram (título, data, rua, instituição, resumo curto, etiquetas), do mais recente ao mais antigo:
     as três ruas de Experiências formam UMA lista só, em ordem cronológica decrescente;
   - os assuntos que mais apareceram e o período que a trajetória conquistada cobre;
   - quais "Saiba Mais" já foram visitados.
   Os recortes que AINDA NÃO foram conquistados nunca aparecem pelo nome (o jogo não entrega
   "spoiler"): só entra a quantidade que falta em cada lista e em cada rua.

   Duas funções públicas:
   - buildSummary()  → objeto com os números e as listas (a janela desenha a partir dele);
   - summaryToText() → o mesmo resumo em texto simples (copiar, baixar .txt, enviar por mensagem).

   Sem DOM, sem three e sem estado global: recebe os dados por parâmetro e devolve valores.
   Por isso roda no Node e é testado em tests/resumo.test.mjs.
   Quem usa: src/ui/resumo.js (janela do resumo).

   Onde mexer:
   - Quantas etiquetas aparecem em "Assuntos mais frequentes" → TOP_TAGS.
   - Frases do texto → buildHeadline() e summaryToText().
   ========================================================================== */

import { displayTags, normalize } from './tagIndex.js'

/** Quantas etiquetas entram em "Assuntos mais frequentes". */
export const TOP_TAGS = 10

/** Tamanho máximo (em caracteres) do resumo de cada recorte dentro do resumo do inventário. */
export const SUMMARY_MAX = 240

/**
 * Encurta um texto sem quebrar palavra e põe "…" no fim: o resumo do inventário é uma visão geral,
 * o texto completo está na página "Saiba Mais" de cada recorte.
 * @param {string} text
 * @param {number} [max=SUMMARY_MAX]
 * @returns {string}
 */
export function clip(text = '', max = SUMMARY_MAX) {
  const plain = String(text).replace(/\s+/g, ' ').trim()
  if (plain.length <= max) return plain
  return `${plain.slice(0, max).replace(/\s+\S*$/, '').replace(/[\s,;:.\-–—]+$/, '')}…`
}

/** Nome de quem é dono do portfólio (aparece no título do texto). */
const OWNER = 'Marina Micas Jardim'

/**
 * Escolhe singular ou plural: plural(1, 'recorte', 'recortes') → 'recorte'.
 * @param {number} n quantidade
 * @param {string} one texto no singular
 * @param {string} many texto no plural
 */
export const plural = (n, one, many) => (n === 1 ? one : many)

/** Completa com zero à esquerda: 5 → '05'. */
const pad = (n) => String(n).padStart(2, '0')

/**
 * Data e hora no padrão brasileiro, no fuso do aparelho: "03/12/2026 às 14:35".
 * (Escrito à mão, sem Intl, para o texto sair igual em qualquer navegador.)
 * @param {Date} date
 * @returns {string}
 */
export const formatDateTime = (date) =>
  `${pad(date.getDate())}/${pad(date.getMonth() + 1)}/${date.getFullYear()} às ${pad(date.getHours())}:${pad(date.getMinutes())}`

/**
 * Nome do arquivo do resumo para baixar: "resumo-inventario-marina-micas-2026-12-03.txt".
 * @param {{generatedAt: string}} summary resultado de buildSummary()
 * @returns {string}
 */
export function summaryFileName(summary) {
  const d = new Date(summary.generatedAt)
  return `resumo-inventario-marina-micas-${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}.txt`
}

/**
 * Frase de abertura do resumo (a primeira coisa que a pessoa lê).
 * @param {{got:number,total:number,percent:number,complete:boolean,period:{from:string,to:string}|null}} s
 */
function buildHeadline({ got, total, percent, complete, period }) {
  if (got === 0) return 'Você ainda não conquistou nenhum recorte. Pedale pelas ruas e atropele os recortes para montar o seu resumo.'
  if (complete) return `Você conheceu toda a trajetória: os ${total} recortes (100%) de ${OWNER}${periodText(period)}.`
  return `Você conquistou ${got} de ${total} ${plural(total, 'recorte', 'recortes')} (${percent}%) da trajetória de ${OWNER}${periodText(period)}.`
}

/** " — de 2003 a 2022" (ou " — em 2022" quando o ano é um só); vazio sem período. */
function periodText(period) {
  if (!period) return ''
  return period.from === period.to ? ` — em ${period.from}` : ` — de ${period.from} a ${period.to}`
}

/**
 * Monta o resumo do inventário a partir do estado atual do jogo.
 *
 * @param {object} o
 * @param {object[]} o.items todos os recortes do jogo (ITEMS de data/level.js), na ordem das ruas
 * @param {Record<string,{label:string}>} o.groups categorias das ruas (GROUPS de data/level.js)
 * @param {Record<string,{label:string}>} [o.sections] listas do resumo (LIST_SECTIONS de data/level.js); cada item escolhe
 *   a sua pelo campo `section` (as 3 ruas de Experiências caem na mesma lista). Sem isso, uma lista por rua (`group`)
 * @param {string[]} o.collected ids dos recortes conquistados (state.collected)
 * @param {string[]} [o.visited] ids dos recortes cujo "Saiba Mais" foi aberto (state.links)
 * @param {Date} [o.now] momento da emissão (padrão: agora)
 * @param {string} [o.siteUrl] endereço do site, usado nos links do texto (sem #…)
 * @returns {{
 *   generatedAt: string, generatedLabel: string, siteUrl: string,
 *   total: number, got: number, missing: number, percent: number, complete: boolean, empty: boolean,
 *   visited: {done: number, total: number},
 *   period: {from: string, to: string}|null,
 *   topTags: {name: string, count: number}[],
 *   headline: string,
 *   sections: {id: string, label: string, got: number, total: number, missing: number, complete: boolean,
 *     streets: {id: string, label: string, got: number, total: number}[], // por rua (só quando a lista junta mais de uma)
 *     items: {id: string, title: string, short: string, date: string, street: string, institution: string,
 *             summary: string, tags: string[], hasPage: boolean, visited: boolean, url: string}[]}[],
 * }}
 */
export function buildSummary({ items, groups, sections: sectionDefs = {}, collected, visited = [], now = new Date(), siteUrl = '' }) {
  const base = String(siteUrl).split('#')[0] // o endereço dos links do texto nunca leva o #… da página atual
  const got = new Set(collected)
  const seen = new Set(visited)

  // 1) uma seção por lista, na ordem em que aparecem em ITEMS (Apresentação, Experiências, Formações); dentro de
  //    cada seção os recortes seguem a ordem de ITEMS, ou seja, cronológica decrescente (do mais recente ao mais antigo).
  //    A lista "Experiências" junta as três ruas; o número de cada rua fica em `streets`.
  /** @type {Map<string, object>} */
  const sections = new Map()
  for (const it of items) {
    const key = it.section ?? it.group
    if (!sections.has(key)) {
      sections.set(key, { id: key, label: sectionDefs[key]?.label ?? groups[key]?.label ?? key, got: 0, total: 0, missing: 0, complete: false, streets: [], items: [] })
    }
    const section = sections.get(key)
    section.total++
    // contagem por rua (só entra em `streets` quando a lista tem mais de uma rua)
    let street = section.streets.find((x) => x.id === it.group)
    if (!street) section.streets.push((street = { id: it.group, label: it.streetLabel ?? groups[it.group]?.label ?? it.group, got: 0, total: 0 }))
    street.total++
    if (!got.has(it.id)) continue // não conquistado: só conta, nunca revela o nome
    section.got++
    street.got++
    const hasPage = it.kind !== 'intro' // a apresentação ("Sobre") não tem página "Saiba Mais"
    section.items.push({
      id: it.id,
      title: it.title,
      short: it.short ?? it.title,
      date: it.date ?? '',
      street: it.kind === 'experiencia' ? (it.streetLabel ?? '') : '', // rua do recorte (as ruas de Experiências estão misturadas)
      institution: it.institution ?? '',
      summary: clip(it.body ?? ''),
      tags: displayTags(it.tags),
      hasPage,
      visited: hasPage && seen.has(it.id),
      url: hasPage ? `${base}#/saiba-mais/${encodeURIComponent(it.id)}` : '',
    })
  }
  // as ruas de cada lista saem na ordem de `groups` (a ordem do mapa: Desenvolvimento, UX/UI Design, Diversos)
  const streetOrder = Object.keys(groups)
  for (const s of sections.values()) {
    s.missing = s.total - s.got
    s.complete = s.got === s.total
    if (s.streets.length < 2) s.streets = [] // uma rua só: o número da lista já diz tudo
    else s.streets.sort((a, b) => streetOrder.indexOf(a.id) - streetOrder.indexOf(b.id))
  }

  // 2) números gerais (só conta o que existe em ITEMS: ids antigos guardados no navegador são ignorados)
  const total = items.length
  const count = [...sections.values()].reduce((sum, s) => sum + s.got, 0)
  const percent = total ? Math.round((count / total) * 100) : 0
  const conquered = items.filter((it) => got.has(it.id))
  const withPage = conquered.filter((it) => it.kind !== 'intro')

  // 3) assuntos mais frequentes entre os recortes conquistados (maiúsculas/acentos não importam)
  /** @type {Map<string,{name:string,count:number}>} */
  const tagCount = new Map()
  for (const it of conquered) {
    for (const name of displayTags(it.tags)) {
      const key = normalize(name)
      const entry = tagCount.get(key) ?? { name, count: 0 }
      entry.count++
      tagCount.set(key, entry)
    }
  }
  const topTags = [...tagCount.values()].sort((a, b) => b.count - a.count || a.name.localeCompare(b.name, 'pt-BR')).slice(0, TOP_TAGS)

  // 4) período: do menor ao maior ano (etiquetas com 4 dígitos) dos recortes conquistados
  const years = conquered.flatMap((it) => (it.tags ?? []).filter((t) => /^\d{4}$/.test(t))).sort()
  const period = years.length ? { from: years[0], to: years[years.length - 1] } : null

  const summary = {
    generatedAt: now.toISOString(),
    generatedLabel: formatDateTime(now),
    siteUrl: base,
    total,
    got: count,
    missing: total - count,
    percent,
    complete: total > 0 && count === total,
    empty: count === 0,
    visited: { done: withPage.filter((it) => seen.has(it.id)).length, total: withPage.length },
    period,
    topTags,
    headline: '',
    sections: [...sections.values()],
  }
  summary.headline = buildHeadline(summary)
  return summary
}

/**
 * O mesmo resumo em texto simples (para copiar, baixar em .txt ou colar numa mensagem).
 * @param {ReturnType<typeof buildSummary>} s resultado de buildSummary()
 * @returns {string}
 */
export function summaryToText(s) {
  const out = []
  out.push(`RESUMO DO INVENTÁRIO — Portfólio de ${OWNER}`)
  out.push(`Emitido em ${s.generatedLabel}`)
  if (s.siteUrl) out.push(s.siteUrl)
  out.push('')
  out.push(s.headline)

  if (!s.empty) {
    out.push('')
    out.push(`Progresso: ${s.got}/${s.total} recortes (${s.percent}%)`)
    if (s.visited.total) out.push(`Páginas "Saiba Mais" visitadas: ${s.visited.done} de ${s.visited.total}`)
    if (s.period) out.push(`Período coberto: ${s.period.from === s.period.to ? s.period.from : `${s.period.from} a ${s.period.to}`}`)
    if (s.topTags.length) out.push(`Assuntos mais frequentes: ${s.topTags.map((t) => (t.count > 1 ? `${t.name} (${t.count})` : t.name)).join(', ')}`)
  }

  for (const sec of s.sections) {
    out.push('')
    out.push(`${sec.label.toUpperCase()} — ${sec.got}/${sec.total}`)
    if (sec.streets.length) out.push(`  Por rua: ${sec.streets.map((r) => `${r.label} ${r.got}/${r.total}`).join(' · ')}`)
    for (const it of sec.items) {
      const meta = [it.date, it.street, it.institution].filter(Boolean).join(' · ')
      out.push(`• ${it.short}${meta ? ` (${meta})` : ''}`)
      if (it.summary) out.push(`  ${it.summary}`)
      if (it.tags.length) out.push(`  Etiquetas: ${it.tags.join(', ')}`)
      if (it.hasPage) out.push(`  Saiba Mais${it.visited ? ' (visitado)' : ''}: ${it.url}`)
    }
    if (sec.missing > 0) out.push(sec.got ? `  … e mais ${sec.missing} ${plural(sec.missing, 'recorte', 'recortes')} para descobrir em ${sec.label}.` : `  Nenhum recorte conquistado ainda (${sec.missing} para descobrir).`)
  }

  out.push('')
  out.push(s.missing > 0 ? `Faltam ${s.missing} ${plural(s.missing, 'recorte', 'recortes')} para conhecer toda a trajetória. Boa pedalada!` : 'Trajetória completa. Obrigada por pedalar até aqui!')
  return out.join('\n')
}
