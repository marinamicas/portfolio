/* ==========================================================================
   ÍNDICE DE TAGS — a "busca" do portfólio

   Lê as etiquetas (`tags`) de todos os recortes e monta:
   - a lista de etiquetas organizada em grupos (janela "Buscar por tags");
   - o mapa etiqueta → recortes (usado para filtrar e para traçar a rota da bike).

   Regras:
   - maiúsculas, minúsculas e acentos não importam ("saude" encontra "Saúde");
   - OR  ("qualquer uma"): o recorte entra se tiver PELO MENOS UMA das etiquetas escolhidas;
   - AND ("todas"):        o recorte entra só se tiver TODAS as etiquetas escolhidas;
   - etiqueta que não está em nenhum grupo de src/data/tags.js cai no grupo "Outras";
   - etiquetas só com 4 dígitos (2025, 2026…) entram sozinhas no grupo "Ano".

   Sem dependência de DOM ou three: roda no Node (testes). Quem usa: ui/search.js e world/autopilot.js.
   ========================================================================== */

import { TAG_GROUPS, YEAR_GROUP, OTHER_GROUP } from '../data/tags.js'

/**
 * Normaliza um texto para comparação: minúsculas, sem acentos e sem espaços nas pontas.
 * @param {string} text
 * @returns {string}
 */
export function normalize(text = '') {
  return String(text)
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .trim()
}

/**
 * Monta o índice de etiquetas.
 * @param {object[]} items recortes (ITEMS de data/level.js); só os que têm `tags` entram
 * @returns {{
 *   groups: {id:string,label:string,tags:{key:string,name:string,count:number}[]}[],
 *   byKey: Map<string, {key:string,name:string,groupId:string,ids:Set<string>}>,
 * }}
 */
export function buildTagIndex(items) {
  /** @type {Map<string, {key:string,name:string,groupId:string,ids:Set<string>}>} */
  const byKey = new Map()

  // 1) grupo declarado de cada etiqueta (src/data/tags.js) e a ordem em que ela foi declarada
  const declared = new Map() // chave → { groupId, order }
  let order = 0
  for (const g of TAG_GROUPS) for (const t of g.tags) declared.set(normalize(t), { groupId: g.id, order: order++ })

  // 2) varre os recortes e junta quem usa cada etiqueta
  for (const item of items) {
    for (const name of item.tags ?? []) {
      const key = normalize(name)
      if (!key) continue
      if (!byKey.has(key)) {
        const isYear = /^\d{4}$/.test(key)
        const groupId = isYear ? YEAR_GROUP.id : (declared.get(key)?.groupId ?? OTHER_GROUP.id)
        byKey.set(key, { key, name, groupId, ids: new Set() })
      }
      byKey.get(key).ids.add(item.id)
    }
  }

  // 3) monta os grupos na ordem da janela; dentro de cada um, ordem declarada (ou mais usadas primeiro)
  const allGroups = [...TAG_GROUPS, YEAR_GROUP, OTHER_GROUP]
  const groups = allGroups
    .map((g) => {
      const tags = [...byKey.values()]
        .filter((t) => t.groupId === g.id)
        .map((t) => ({ key: t.key, name: t.name, count: t.ids.size }))
      if (g.id === YEAR_GROUP.id) tags.sort((a, b) => b.name.localeCompare(a.name)) // anos: do mais novo ao mais antigo
      else if (g.id === OTHER_GROUP.id) tags.sort((a, b) => b.count - a.count || a.name.localeCompare(b.name, 'pt-BR'))
      else tags.sort((a, b) => declared.get(a.key).order - declared.get(b.key).order)
      return { id: g.id, label: g.label, tags }
    })
    .filter((g) => g.tags.length > 0)

  return { groups, byKey }
}

/**
 * Filtra as etiquetas pelo que a pessoa digitou na caixa de busca.
 * @param {ReturnType<typeof buildTagIndex>} index
 * @param {string} query texto digitado (vazio = todas)
 * @returns {ReturnType<typeof buildTagIndex>['groups']} grupos só com as etiquetas que combinam
 */
export function filterGroups(index, query) {
  const q = normalize(query)
  if (!q) return index.groups
  return index.groups
    .map((g) => ({ ...g, tags: g.tags.filter((t) => t.key.includes(q) || normalize(g.label).includes(q)) }))
    .filter((g) => g.tags.length > 0)
}

/**
 * Ids dos recortes que combinam com as etiquetas escolhidas.
 * - 'or'  → pelo menos uma etiqueta;  - 'and' → todas as etiquetas.
 * Sem etiquetas escolhidas devolve lista vazia (nada é filtrado).
 * @param {ReturnType<typeof buildTagIndex>} index
 * @param {Iterable<string>} selectedKeys chaves normalizadas das etiquetas escolhidas
 * @param {'or'|'and'} [mode='or']
 * @returns {Set<string>}
 */
export function matchItems(index, selectedKeys, mode = 'or') {
  const keys = [...selectedKeys].filter((k) => index.byKey.has(k))
  const result = new Set()
  if (!keys.length) return result
  if (mode === 'and') {
    const [first, ...rest] = keys.map((k) => index.byKey.get(k).ids)
    for (const id of first) if (rest.every((s) => s.has(id))) result.add(id)
  } else {
    for (const k of keys) for (const id of index.byKey.get(k).ids) result.add(id)
  }
  return result
}

/**
 * Etiquetas que aparecem no cartão 3D, na janela presa no chão e na lista de resultados:
 * tira a 1ª (a categoria, que já é a rua onde o recorte está) e o ano (que já aparece na data).
 * @param {string[]} tags etiquetas completas do recorte
 * @returns {string[]}
 */
export const displayTags = (tags = []) => tags.slice(1).filter((t) => !/^\d{4}$/.test(t))
