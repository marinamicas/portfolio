/* ==========================================================================
   TESTE DO RESUMO DO INVENTÁRIO (roda no Node, sem navegador): node tests/resumo.test.mjs

   Confere src/utils/resumo.js, que gera o resumo do botão "Emitir resumo":
   1. inventário vazio → mensagem de "nada conquistado" e nenhum recorte listado;
   2. inventário parcial → números por rua, porcentagem, período, assuntos e "Saiba Mais" visitados certos;
   3. NENHUM recorte que ainda não foi conquistado aparece pelo nome (o jogo não entrega "spoiler");
   4. inventário completo → 100%, sem "faltam";
   5. ids antigos guardados no navegador (que não existem mais) são ignorados;
   6. links do texto (#/saiba-mais/<id>) com o endereço do site, sem levar o #… da página atual;
   7. cada emissão é nova (reflete o inventário do momento) e não altera os dados recebidos;
   8. as etiquetas são contadas sem diferenciar maiúsculas/acentos e o ranking respeita TOP_TAGS;
   9. data/hora e nome do arquivo no padrão brasileiro;
  10. as três ruas de Experiências formam UMA lista, do mais recente ao mais antigo (a rua aparece em cada item e
      o número de cada rua em "Por rua"); as Formações têm a lista delas, também do mais recente ao mais antigo.
   Sai com código 1 se algum teste falhar (usado também pelo GitHub Actions).
   ========================================================================== */
import { GROUPS, ITEMS, itemsOfStreet, LIST_SECTIONS } from '../src/data/level.js'
import { buildSummary, clip, formatDateTime, plural, SUMMARY_MAX, summaryFileName, summaryToText, TOP_TAGS } from '../src/utils/resumo.js'

let failed = 0
/** Roda um teste: imprime ✓/✗ e guarda a mensagem do erro (sem interromper os outros). */
function test(name, fn) {
  try {
    fn()
    console.log(`✓ ${name}`)
  } catch (err) {
    failed++
    console.log(`✗ ${name}\n    ${err.message}`)
  }
}
/** Falha com `msg` se `cond` for falso. */
const ok = (cond, msg) => {
  if (!cond) throw new Error(msg)
}
/** Falha se a e b forem diferentes (comparação simples com ===). */
const eq = (a, b, msg) => ok(a === b, `${msg}: esperado ${JSON.stringify(b)}, veio ${JSON.stringify(a)}`)

// Momento fixo (hora local do aparelho) para o texto sair sempre igual
const NOW = new Date(2026, 11, 3, 14, 5)
const SITE = 'https://marinamicas.github.io/portfolio/'
const emit = (collected, visited = [], extra = {}) => buildSummary({ items: ITEMS, groups: GROUPS, sections: LIST_SECTIONS, collected, visited, now: NOW, siteUrl: SITE, ...extra })

// Um inventário parcial de exemplo: a apresentação + 2 formações + 3 de cada uma das outras ruas
const pick = (group, n) => ITEMS.filter((i) => i.group === group).slice(0, n).map((i) => i.id)
const PARTIAL = [...pick('intro', 1), ...pick('formacoes', 2), ...pick('design', 3), ...pick('desenvolvimento', 3), ...pick('diversos', 3)]

test('inventário vazio: nada conquistado, nada listado', () => {
  const s = emit([])
  ok(s.empty && !s.complete, 'deveria estar vazio e incompleto')
  eq(s.got, 0, 'conquistados')
  eq(s.percent, 0, 'porcentagem')
  eq(s.missing, ITEMS.length, 'faltando')
  ok(/ainda não conquistou nenhum recorte/.test(s.headline), `frase de abertura inesperada: ${s.headline}`)
  ok(s.sections.every((sec) => sec.items.length === 0), 'nenhuma seção deveria listar recortes')
  eq(s.topTags.length, 0, 'assuntos')
  eq(s.period, null, 'período')
  const text = summaryToText(s)
  ok(text.includes('Nenhum recorte conquistado ainda'), 'o texto deveria dizer que nada foi conquistado')
  ok(!text.includes('•'), 'o texto não deveria ter nenhum recorte listado')
})

test('uma seção por lista (Apresentação, Experiências, Formações) e os totais batem com ITEMS', () => {
  const s = emit([])
  eq(s.sections.map((x) => x.id).join(','), 'intro,experiencias,formacoes', 'ordem das seções')
  eq(s.sections.map((x) => x.label).join(','), 'Apresentação,Experiências,Formações', 'nomes das seções')
  for (const sec of s.sections) eq(sec.total, ITEMS.filter((i) => i.section === sec.id).length, `total da lista ${sec.id}`)
  eq(s.sections.reduce((n, x) => n + x.total, 0), ITEMS.length, 'soma dos totais')
  eq(s.total, ITEMS.length, 'total geral')
  // as três ruas de Experiências aparecem como números por rua dentro da lista; as outras listas não têm "Por rua"
  const exp = s.sections.find((x) => x.id === 'experiencias')
  eq(exp.streets.map((r) => `${r.label} ${r.total}`).join(','), 'Desenvolvimento 5,UX/UI Design 17,Diversos 22', 'números por rua')
  ok(s.sections.filter((x) => x.id !== 'experiencias').every((x) => x.streets.length === 0), 'só a lista de Experiências junta ruas')
})

test('inventário parcial: números por rua, porcentagem e "Saiba Mais" visitados', () => {
  const visited = [...pick('formacoes', 1), ...pick('design', 2), ...pick('intro', 1)] // a apresentação não tem página: não conta
  const s = emit(PARTIAL, visited)
  eq(s.got, PARTIAL.length, 'conquistados')
  eq(s.percent, Math.round((PARTIAL.length / ITEMS.length) * 100), 'porcentagem')
  eq(s.missing, ITEMS.length - PARTIAL.length, 'faltando')
  ok(!s.empty && !s.complete, 'não deveria estar vazio nem completo')
  const by = Object.fromEntries(s.sections.map((x) => [x.id, x]))
  const rua = (label) => by.experiencias.streets.find((r) => r.label === label)
  eq(by.formacoes.got, 2, 'formações conquistadas')
  eq(by.experiencias.got, 9, 'experiências conquistadas (3 de cada rua)')
  eq(rua('UX/UI Design').got, 3, 'design conquistados')
  eq(rua('Desenvolvimento').got, 3, 'desenvolvimento conquistados')
  eq(rua('Diversos').got, 3, 'diversos conquistados')
  eq(by.intro.got, 1, 'apresentação')
  eq(by.formacoes.missing, 1, 'formações que faltam')
  eq(s.visited.total, PARTIAL.length - 1, 'recortes com página "Saiba Mais" (sem a apresentação)')
  eq(s.visited.done, 3, '"Saiba Mais" visitados')
  ok(/Você conquistou \d+ de 48 recortes/.test(s.headline), `frase de abertura inesperada: ${s.headline}`)
})

test('período e assuntos vêm só dos recortes conquistados', () => {
  const formacoes = ITEMS.filter((i) => i.group === 'formacoes')
  const s = emit(formacoes.map((i) => i.id))
  const years = formacoes.flatMap((i) => i.tags.filter((t) => /^\d{4}$/.test(t))).sort()
  eq(s.period.from, years[0], 'primeiro ano')
  eq(s.period.to, years.at(-1), 'último ano')
  ok(s.topTags.length > 0 && s.topTags.length <= TOP_TAGS, 'quantidade de assuntos')
  ok(s.topTags.every((t) => !/^\d{4}$/.test(t.name)), 'ano não é assunto')
  ok(s.topTags.every((t) => t.name !== 'Formações'), 'a categoria da rua não é assunto')
  for (let i = 1; i < s.topTags.length; i++) ok(s.topTags[i - 1].count >= s.topTags[i].count, 'assuntos fora de ordem')
  ok(s.headline.includes(` — de ${years[0]} a ${years.at(-1)}`), `período fora da frase: ${s.headline}`)
})

test('não revela o nome de nenhum recorte que ainda não foi conquistado', () => {
  const s = emit(PARTIAL)
  const text = summaryToText(s)
  const listed = text.split('\n').filter((l) => l.startsWith('• '))
  eq(listed.length, PARTIAL.length, 'recortes listados no texto')
  for (const it of ITEMS) {
    const line = listed.find((l) => l.startsWith(`• ${it.short}`))
    if (PARTIAL.includes(it.id)) ok(line, `faltou o recorte conquistado "${it.short}"`)
    else ok(!line, `o recorte NÃO conquistado "${it.short}" apareceu no resumo`)
    if (!PARTIAL.includes(it.id)) ok(!text.includes(it.id), `o id do recorte NÃO conquistado "${it.id}" apareceu no resumo`)
  }
  ok(/… e mais \d+ recortes? para descobrir em Experiências/.test(text), 'o texto deveria dizer quantos faltam nas Experiências')
  ok(text.includes('Por rua: Desenvolvimento 3/5 · UX/UI Design 3/17 · Diversos 3/22'), 'o texto deveria trazer o número de cada rua')
})

test('inventário completo: 100%, sem "faltam" e sem "… e mais"', () => {
  const s = emit(ITEMS.map((i) => i.id), ITEMS.map((i) => i.id))
  ok(s.complete && !s.empty, 'deveria estar completo')
  eq(s.percent, 100, 'porcentagem')
  eq(s.missing, 0, 'faltando')
  ok(s.sections.every((x) => x.complete && x.missing === 0), 'toda rua deveria estar completa')
  ok(/toda a trajetória/.test(s.headline), `frase de abertura inesperada: ${s.headline}`)
  eq(s.visited.done, s.visited.total, '"Saiba Mais" visitados')
  const text = summaryToText(s)
  ok(!text.includes('… e mais') && !text.includes('Faltam'), 'não deveria sobrar nada a descobrir')
  ok(text.includes('Trajetória completa'), 'faltou a frase final de trajetória completa')
  eq(text.split('\n').filter((l) => l.startsWith('• ')).length, ITEMS.length, 'recortes listados')
})

test('as experiências das três ruas saem numa lista só, do mais recente ao mais antigo (resumo e texto)', () => {
  const s = emit(ITEMS.map((i) => i.id))
  const dataDe = new Map(ITEMS.map((i) => [i.id, i.sort]))
  const exp = s.sections.find((x) => x.id === 'experiencias')
  eq(exp.items.length, 44, 'experiências listadas')
  const datas = exp.items.map((i) => dataDe.get(i.id))
  ok(datas.every((d, n) => n === 0 || datas[n - 1] >= d), `Experiências fora de ordem decrescente: ${datas.join(' → ')}`)
  eq(new Set(exp.items.map((i) => i.street)).size, 3, 'as três ruas aparecem misturadas na mesma lista')
  ok(exp.items.every((i) => i.street), 'cada experiência diz a rua dela')
  // dentro de cada rua a ordem continua sendo a do mapa (do mais recente, perto da bifurcação, ao mais antigo)
  for (const g of ['desenvolvimento', 'design', 'diversos']) {
    const ids = new Set(itemsOfStreet(g).map((i) => i.id))
    eq(exp.items.filter((i) => ids.has(i.id)).map((i) => i.id).join(','), itemsOfStreet(g).map((i) => i.id).join(','), `ordem da rua ${g} dentro da lista`)
  }
  // formações: lista própria, também do mais recente ao mais antigo
  const form = s.sections.find((x) => x.id === 'formacoes')
  eq(form.items.map((i) => i.id).join(','), itemsOfStreet('formacoes').map((i) => i.id).join(','), 'ordem das formações')
  ok(form.items.every((i) => i.street === ''), 'formação não tem rua')
  // no texto: os "•" das experiências seguem a mesma ordem e trazem a rua entre parênteses
  const linhas = summaryToText(s).split('\n').filter((l) => l.startsWith('• '))
  exp.items.forEach((it, n) => ok(linhas[n + 1].startsWith(`• ${it.short} (`), `texto: a ${n + 1}ª experiência deveria ser "${it.short}", veio "${linhas[n + 1].slice(0, 60)}"`))
  ok(/\((?:[^)]*· )?(Desenvolvimento|UX\/UI Design|Diversos)(?: · [^)]*)?\)/.test(linhas[1]), `a rua deveria vir entre parênteses: ${linhas[1]}`)
})

test('ids que não existem mais são ignorados', () => {
  const s = emit([...pick('formacoes', 1), 'recorte-que-nao-existe', 'outro-id-antigo'])
  eq(s.got, 1, 'conquistados')
  eq(s.missing, ITEMS.length - 1, 'faltando')
})

test('links do texto: endereço do site + #/saiba-mais/<id>, sem o # da página atual e sem link para a apresentação', () => {
  const s = emit(PARTIAL, [], { siteUrl: `${SITE}#/saiba-mais/qualquer-coisa` })
  eq(s.siteUrl, SITE, 'endereço do site')
  const items = s.sections.flatMap((x) => x.items)
  for (const it of items) {
    if (it.hasPage) eq(it.url, `${SITE}#/saiba-mais/${encodeURIComponent(it.id)}`, `link de ${it.id}`)
    else eq(it.url, '', `a apresentação não tem página (${it.id})`)
  }
  const text = summaryToText(s)
  eq(text.split('\n').filter((l) => /^ {2}Saiba Mais( \(visitado\))?: /.test(l)).length, items.filter((i) => i.hasPage).length, 'linhas de "Saiba Mais" no texto')
})

test('cada emissão é nova e os dados recebidos não são alterados', () => {
  const collected = pick('formacoes', 1)
  const visited = []
  const antes = JSON.stringify({ collected, visited })
  const a = emit(collected, visited)
  collected.push(...pick('design', 2)) // a pessoa conquistou mais dois e emitiu de novo
  const b = emit(collected, visited)
  eq(a.got, 1, 'primeira emissão')
  eq(b.got, 3, 'segunda emissão')
  ok(a.got !== b.got && summaryToText(a) !== summaryToText(b), 'as duas emissões deveriam ser diferentes')
  collected.length = 1
  eq(JSON.stringify({ collected, visited }), antes, 'os dados recebidos foram alterados')
})

test('etiquetas: contagem sem diferenciar maiúsculas/acentos, desempate alfabético e limite TOP_TAGS', () => {
  const items = Array.from({ length: 14 }, (_, i) => ({
    id: `x${i}`,
    group: 'g',
    kind: 'experiencia',
    title: `Recorte ${i}`,
    short: `R${i}`,
    date: '2020',
    body: 'Texto.',
    // 1ª = categoria (não conta), última = ano (não conta); "Saúde" e "saude" são a mesma etiqueta
    tags: ['Cat', i % 2 ? 'Saúde' : 'saude', `Tag ${i}`, i < 3 ? 'Figma' : 'Outra', String(2010 + i)],
  }))
  const s = buildSummary({ items, groups: { g: { label: 'Rua G' } }, collected: items.map((i) => i.id), now: NOW })
  eq(s.topTags.length, TOP_TAGS, 'limite de assuntos')
  eq(s.topTags[0].count, 14, 'Saúde/saude somam as duas grafias')
  eq(s.topTags[0].name, 'saude', 'o nome é o da primeira grafia encontrada')
  eq(s.topTags[1].name, 'Outra', '2º assunto')
  eq(s.topTags[1].count, 11, 'contagem de "Outra"')
  eq(s.topTags[2].name, 'Figma', '3º assunto')
  eq(s.topTags[3].name, 'Tag 0', 'empate: ordem alfabética')
  eq(s.period.from, '2010', 'primeiro ano')
  eq(s.period.to, '2023', 'último ano')
})

test('o resumo de cada recorte é curto e termina em palavra inteira', () => {
  const s = emit(ITEMS.map((i) => i.id))
  for (const it of s.sections.flatMap((x) => x.items)) ok(it.summary.length <= SUMMARY_MAX + 1, `resumo longo demais em ${it.id}: ${it.summary.length} caracteres`)
  eq(clip('Texto curto.'), 'Texto curto.', 'texto curto fica igual')
  eq(clip('  vários   espaços\n\nviram um só  '), 'vários espaços viram um só', 'espaços e quebras de linha')
  const longo = clip('palavra '.repeat(100), 50)
  ok(longo.endsWith('palavra…') && longo.length <= 51, `corte em palavra inteira: ${longo}`)
})

test('data e hora no padrão brasileiro, nome do arquivo e plural', () => {
  eq(formatDateTime(NOW), '03/12/2026 às 14:05', 'data e hora')
  const s = emit([])
  eq(s.generatedLabel, '03/12/2026 às 14:05', 'rótulo do resumo')
  eq(summaryFileName(s), 'resumo-inventario-marina-micas-2026-12-03.txt', 'nome do arquivo')
  eq(plural(1, 'recorte', 'recortes'), 'recorte', 'singular')
  eq(plural(2, 'recorte', 'recortes'), 'recortes', 'plural')
  eq(plural(0, 'recorte', 'recortes'), 'recortes', 'zero')
  const text = summaryToText(s)
  ok(text.startsWith('RESUMO DO INVENTÁRIO — Portfólio de Marina Micas Jardim\nEmitido em 03/12/2026 às 14:05\n'), 'cabeçalho do texto')
})

console.log(failed ? `\n${failed} teste(s) com problema` : '\nTodos os testes do resumo passaram')
process.exit(failed ? 1 : 0)
