import { GROUPS, ITEMS, mostRecentFirst } from '../data/level.js'
import { state } from '../core/state.js'
import { escapeHTML } from '../utils/richText.js'
import { buildTagIndex, filterGroups, matchItems, normalize } from '../utils/tagIndex.js'
import { clearRoute, onRouteChange, routeState, showRoute, startAutopilot, stopAutopilot } from '../world/autopilot.js'
import { toast } from './effects.js'
import { ui } from './modal.js'
import { ICONS, tagIconHTML } from './icons.js'
import { blurIfPointer } from './a11y.js'

/* ==========================================================================
   BUSCA POR TAGS + BARRA DA ROTA

   Botão "Buscar tags" do HUD → janela com todas as etiquetas dos recortes, organizadas em grupos
   (src/data/tags.js). A pessoa escolhe etiquetas e vê na hora quais recortes combinam
   ("qualquer uma" = OU, ou "todas" = E), na lista de resultados em ordem cronológica
   decrescente (do mais recente ao mais antigo, misturando as ruas). Dali:
   - "Traçar rota": o jogo desenha no chão a linha neon até os recortes encontrados (ainda de pé);
   - "Piloto automático": além de traçar, a bike percorre a rota sozinha explodindo todos eles.
   Enquanto há uma rota, a barra #route-bar (dentro do HUD) mostra o progresso e os botões
   Piloto automático / Parar / Limpar.

   Para a janela não ficar poluída (principalmente no celular): os grupos de etiquetas são recolhíveis
   (começa aberto só "Categoria") e o botão "Recolher etiquetas" esconde filtro, modo e grupos de uma vez,
   deixando à vista só as etiquetas escolhidas, a lista de recortes e os botões. Vale no celular e no computador.

   As etiquetas vêm dos próprios recortes (campo `tags` em src/data/experiencias.js e formacoes.js):
   etiqueta nova aparece aqui sozinha. A escolha fica guardada enquanto a página estiver aberta.

   Depende de: level.js (ITEMS, GROUPS, mostRecentFirst), state.js (o que já foi conquistado), tagIndex.js,
   world/autopilot.js (rota e piloto), modal.js (a janela) e effects.js (avisos).
   Quem usa: main.js (só importa este arquivo, que se liga sozinho ao botão e à barra).
   Aparência: blocos "Busca por tags" e "Barra da rota" em src/styles/main.css.

   Onde mexer:
   - Textos da janela → shellHTML().
   - Aviso de por que não dá para traçar rota / ligar o piloto → blockReason().
   - Agrupamento das etiquetas → src/data/tags.js.
   ========================================================================== */

const $ = (s) => document.querySelector(s)
/** Índice de etiquetas, montado uma vez com todos os recortes. */
const index = buildTagIndex(ITEMS)

/* ---------------- Estado da busca (vale enquanto a página estiver aberta) ---------------- */
/** Etiquetas escolhidas (chaves normalizadas: sem acento nem maiúsculas). */
const selected = new Set()
/** 'or' = qualquer uma das etiquetas; 'and' = todas. */
let mode = 'or'
/** Texto digitado na caixa "filtrar etiquetas". */
let query = ''
/** Elementos da janela aberta (null enquanto fechada). */
let els = null
/** true = área das etiquetas (filtro, modo e grupos) à vista; false = recolhida. Vale para celular e computador. */
let pickerOpen = true
/** Grupos de etiquetas abertos (ids de src/data/tags.js). Começa só com "Categoria" para a janela ficar enxuta. */
const openGroups = new Set(['categoria'])

/** Ids dos recortes que combinam com as etiquetas escolhidas. */
const matched = () => matchItems(index, selected, mode)
/** Nome bonito de uma etiqueta (como está escrita nos dados). */
const nameOf = (key) => index.byKey.get(key)?.name ?? key

/* ---------------- Janela de busca ---------------- */

/** Esqueleto da janela (as listas são preenchidas por renderGroups e refresh). */
function shellHTML() {
  return `<div class="search-ui">
    <p class="tag">Busca</p>
    <h2 class="search-title">${tagIconHTML('', 28)} Buscar por tags</h2>
    <p class="search-help">Escolha etiquetas para ver quais recortes combinam. O jogo traça o caminho até eles no mapa e, se você quiser, a bike vai sozinha, explodindo todos pelo caminho.</p>
    <div class="search-toolbar">
      <button type="button" class="search-toggle" data-search-picker aria-controls="search-picker">
        <span class="search-toggle-icon" aria-hidden="true"></span><span class="search-toggle-text"></span>
      </button>
      <button type="button" class="search-toggle" data-search-groups-all aria-controls="search-groups"></button>
    </div>
    <div class="search-picker" id="search-picker">
      <label class="search-filter">
        <span class="sr-only">Filtrar etiquetas</span>
        <input type="search" placeholder="Filtrar etiquetas (ex.: saúde, figma, 2025)" autocomplete="off" spellcheck="false" value="${escapeHTML(query)}" aria-controls="search-groups">
      </label>
      <div class="search-mode" role="group" aria-label="Como combinar as etiquetas escolhidas">
        <button type="button" data-mode="or" aria-describedby="search-mode-hint">Qualquer uma</button>
        <button type="button" data-mode="and" aria-describedby="search-mode-hint">Todas juntas</button>
      </div>
      <p class="search-mode-hint" id="search-mode-hint"></p>
      <div class="search-groups" id="search-groups" role="region" aria-label="Lista de etiquetas" tabindex="-1"></div>
    </div>
    <div class="search-selected" aria-live="polite" aria-label="Etiquetas escolhidas"></div>
    <p class="search-summary" aria-live="polite"></p>
    <details class="search-results-box">
      <summary>Ver recortes encontrados</summary>
      <ul class="search-results" aria-label="Recortes encontrados"></ul>
    </details>
    <div class="actions search-actions">
      <p class="search-notice hidden" id="search-notice" role="status"></p>
      <button type="button" class="btn" data-search-go aria-describedby="search-notice">${ICONS.play} Piloto automático</button>
      <button type="button" class="btn" data-search-route aria-describedby="search-notice">Traçar rota</button>
      <button type="button" class="btn ghost" data-search-clear>Limpar escolha</button>
    </div>
  </div>`
}

/** Explicação curta do modo escolhido (aparece logo abaixo dos dois botões de modo). */
const MODE_HINT = {
  or: '"Qualquer uma": mostra os recortes que têm PELO MENOS UMA das etiquetas escolhidas (a lista cresce a cada etiqueta).',
  and: '"Todas juntas": mostra só os recortes que têm TODAS as etiquetas escolhidas ao mesmo tempo (a lista diminui a cada etiqueta).',
}

/**
 * Por que não dá para traçar a rota nem ligar o piloto automático agora? ('' = dá).
 * @param {number} found quantos recortes combinam com a escolha
 * @param {number} pending quantos deles ainda estão de pé no mapa
 * @returns {string}
 */
function blockReason(found, pending) {
  if (!selected.size) return 'Escolha pelo menos uma etiqueta para traçar a rota ou ligar o piloto automático.'
  if (!found) {
    return mode === 'and' && selected.size > 1
      ? 'Nenhum recorte combina com todas essas etiquetas ao mesmo tempo. Tente remover alguma etiqueta ou mudar para "Qualquer uma".'
      : 'Nenhum recorte combina com essa escolha. Tente outra etiqueta.'
  }
  if (!pending) {
    return `${found === 1 ? 'O recorte encontrado já foi conquistado' : `Todos os ${found} recortes encontrados já foram conquistados`}: não sobrou nenhum de pé no mapa para a rota. Abra o "Saiba Mais" na lista de recortes ou escolha outras etiquetas.`
  }
  return ''
}

/**
 * Preenche as listas de etiquetas por grupo (refeito só quando o texto do filtro muda).
 * Cada grupo é recolhível (<details>): abre/fecha tocando no nome. Com texto no filtro, todos os
 * grupos que sobraram abrem sozinhos, para mostrar as etiquetas encontradas.
 */
function renderGroups() {
  const groups = filterGroups(index, query)
  const filtering = !!normalize(query)
  els.groups.innerHTML = groups.length
    ? groups
        .map(
          (g) => `<details class="search-group" data-group="${escapeHTML(g.id)}" ${filtering || openGroups.has(g.id) ? 'open' : ''}>
            <summary><span class="search-group-name">${escapeHTML(g.label)}</span> <small class="search-group-count"></small></summary>
            <div class="chips">${g.tags
              .map((t) => `<button type="button" class="chip" data-key="${escapeHTML(t.key)}" aria-pressed="${selected.has(t.key)}">${escapeHTML(t.name)} <small>${t.count}</small></button>`)
              .join('')}</div>
          </details>`,
        )
        .join('')
    : '<p class="search-empty">Nenhuma etiqueta com esse texto.</p>'
}

/** Atualiza os botões de recolher (área das etiquetas e "abrir/fechar todos os grupos") e a contagem de cada grupo. */
function renderToggles() {
  els.picker.classList.toggle('hidden', !pickerOpen)
  els.root.classList.toggle('picker-closed', !pickerOpen)
  const pick = els.root.querySelector('[data-search-picker]')
  pick.setAttribute('aria-expanded', String(pickerOpen))
  pick.querySelector('.search-toggle-text').textContent = pickerOpen ? 'Recolher etiquetas' : `Mostrar etiquetas${selected.size ? ` (${selected.size} escolhida${selected.size > 1 ? 's' : ''})` : ''}`
  const all = els.root.querySelector('[data-search-groups-all]')
  const details = [...els.groups.querySelectorAll('details.search-group')]
  const anyOpen = details.some((d) => d.open)
  all.classList.toggle('hidden', !pickerOpen || !details.length)
  all.textContent = anyOpen ? 'Fechar todos os grupos' : 'Abrir todos os grupos'
  // quantas etiquetas de cada grupo estão escolhidas (aparece ao lado do nome, útil com o grupo fechado)
  for (const d of details) {
    const n = [...d.querySelectorAll('.chip[data-key]')].filter((b) => selected.has(b.dataset.key)).length
    d.querySelector('.search-group-count').textContent = n ? `${n} escolhida${n > 1 ? 's' : ''}` : ''
  }
}

/** Atualiza tudo o que depende da escolha: etiquetas marcadas, resumo, lista de recortes e botões. */
function refresh() {
  if (!els) return
  // botões das etiquetas e do modo
  els.groups.querySelectorAll('.chip[data-key]').forEach((b) => b.setAttribute('aria-pressed', String(selected.has(b.dataset.key))))
  els.root.querySelectorAll('[data-mode]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.mode === mode)))
  renderToggles()
  els.modeHint.textContent = MODE_HINT[mode]
  // etiquetas escolhidas (com × para tirar)
  els.selected.innerHTML = selected.size
    ? [...selected].map((k) => `<button type="button" class="chip on" data-unselect="${escapeHTML(k)}" aria-label="Tirar ${escapeHTML(nameOf(k))}">${escapeHTML(nameOf(k))} ${ICONS.close}</button>`).join('')
    : '<span class="search-empty">Nenhuma etiqueta escolhida.</span>'
  // recortes encontrados
  const ids = matched()
  // lista única misturando as ruas: do mais recente ao mais antigo (a ordem da rota, no autopilot.js, é outra: a do caminho)
  const found = ITEMS.filter((it) => ids.has(it.id)).sort(mostRecentFirst)
  const pending = found.filter((it) => !state.collected.includes(it.id))
  els.summary.textContent = !selected.size
    ? ''
    : found.length
      ? `${found.length} ${found.length === 1 ? 'recorte encontrado' : 'recortes encontrados'} · ${pending.length} ainda no mapa · ${found.length - pending.length} já ${found.length - pending.length === 1 ? 'conquistado' : 'conquistados'}`
      : 'Nenhum recorte encontrado.'
  els.results.innerHTML = found
    .map((it) => {
      const got = state.collected.includes(it.id)
      return `<li class="${got ? 'got' : ''}">
        <span><strong>${escapeHTML(it.short)}</strong><small>${escapeHTML(GROUPS[it.group].label)} · ${escapeHTML(it.date)}</small></span>
        ${got ? `<a class="btn" href="#/saiba-mais/${encodeURIComponent(it.id)}" data-detail="${escapeHTML(it.id)}">Saiba Mais</a>` : '<em>no mapa</em>'}
      </li>`
    })
    .join('')
  els.resultsBox.querySelector('summary').textContent = found.length ? `Ver recortes encontrados (${found.length})` : 'Ver recortes encontrados'
  els.resultsBox.classList.toggle('hidden', !found.length)
  // sem recorte de pé não há rota para traçar: os botões ficam desligados e o aviso explica o motivo
  const reason = blockReason(found.length, pending.length)
  els.root.querySelectorAll('[data-search-go],[data-search-route]').forEach((b) => (b.disabled = pending.length === 0))
  els.root.querySelector('[data-search-clear]').disabled = selected.size === 0
  els.notice.textContent = reason
  els.notice.classList.toggle('hidden', !reason)
  // "Todas juntas" sem resultado: atalho para trocar de modo na hora
  if (!found.length && selected.size > 1 && mode === 'and') {
    els.notice.insertAdjacentHTML('beforeend', ' <button type="button" class="search-notice-btn" data-mode="or">Mudar para "Qualquer uma"</button>')
  }
}

/**
 * Abre a janela de busca.
 * @param {object} [o]
 * @param {string[]|null} [o.select=null] se informado, troca a escolha atual por estas etiquetas
 */
export function openSearch({ select = null } = {}) {
  if (select) {
    selected.clear()
    for (const t of select) if (index.byKey.has(normalize(t))) selected.add(normalize(t))
    query = ''
  }
  ui.open(shellHTML(), { className: 'search-card' })
  const root = ui.content.querySelector('.search-ui')
  els = {
    root,
    input: root.querySelector('.search-filter input'),
    selected: root.querySelector('.search-selected'),
    groups: root.querySelector('.search-groups'),
    picker: root.querySelector('.search-picker'),
    summary: root.querySelector('.search-summary'),
    results: root.querySelector('.search-results'),
    resultsBox: root.querySelector('.search-results-box'),
    notice: root.querySelector('.search-notice'),
    modeHint: root.querySelector('.search-mode-hint'),
  }
  // Computador: a lista de recortes encontrados já começa aberta. Celular: começa recolhida (interface mais limpa)
  els.resultsBox.open = !matchMedia('(max-width: 600px)').matches
  renderGroups()
  refresh()
}

/**
 * Traça a rota (e opcionalmente liga o piloto automático) para a escolha atual.
 * @param {boolean} autopilot true = também liga o piloto automático
 */
function trace(autopilot) {
  const res = showRoute(matched())
  if (!res) return toast('Todos os recortes dessa busca já foram conquistados.')
  ui.close()
  if (!autopilot) return toast(`Rota traçada: ${res.count} ${res.count === 1 ? 'recorte' : 'recortes'} · ${res.length} m. Siga a linha neon ou ligue o piloto automático.`, 4)
  if (startAutopilot()) toast(`Piloto automático ligado: ${res.count} ${res.count === 1 ? 'recorte' : 'recortes'}. Qualquer tecla devolve o controle.`, 4)
  else toast('Comece o jogo (botão "Começar") para usar o piloto automático. A rota já está traçada.', 4)
}

// Cliques dentro da janela de busca (delegação: o conteúdo é recriado a cada abertura)
ui.content.addEventListener('click', (e) => {
  if (!els || !e.target.closest('.search-ui')) return
  const chip = e.target.closest('.chip[data-key]')
  if (chip) {
    const k = chip.dataset.key
    selected.has(k) ? selected.delete(k) : selected.add(k)
    return refresh()
  }
  const un = e.target.closest('[data-unselect]')
  if (un) {
    selected.delete(un.dataset.unselect)
    return refresh()
  }
  const m = e.target.closest('[data-mode]')
  if (m) {
    mode = m.dataset.mode
    const fromNotice = !!m.closest('.search-notice')
    refresh()
    // o atalho do aviso some ao trocar de modo: o foco vai para o botão do modo escolhido
    if (fromNotice) els.root.querySelector(`.search-mode [data-mode="${mode}"]`)?.focus()
    return
  }
  if (e.target.closest('[data-search-picker]')) {
    pickerOpen = !pickerOpen
    return renderToggles()
  }
  if (e.target.closest('[data-search-groups-all]')) {
    const details = [...els.groups.querySelectorAll('details.search-group')]
    const open = !details.some((d) => d.open)
    for (const d of details) d.open = open // cada "toggle" abaixo atualiza openGroups e os botões
    return
  }
  if (e.target.closest('[data-search-clear]')) {
    selected.clear()
    return refresh()
  }
  if (e.target.closest('[data-search-route]')) return trace(false)
  if (e.target.closest('[data-search-go]')) return trace(true)
})
ui.content.addEventListener('input', (e) => {
  if (!els || !e.target.closest('.search-filter')) return
  query = e.target.value
  renderGroups()
  refresh()
})
// Abriu/fechou um grupo de etiquetas: lembra a escolha (sem filtro digitado) e atualiza os botões.
// O evento "toggle" não sobe pela árvore, por isso a escuta é na fase de captura.
ui.content.addEventListener(
  'toggle',
  (e) => {
    const d = e.target
    if (!els || !d.matches?.('details.search-group')) return
    if (!normalize(query)) d.open ? openGroups.add(d.dataset.group) : openGroups.delete(d.dataset.group)
    renderToggles()
  },
  true,
)
// Fechou a janela: solta as referências aos elementos (a próxima abertura cria tudo de novo)
const modalEl = $('#modal')
new MutationObserver(() => {
  if (modalEl.classList.contains('hidden')) els = null
}).observe(modalEl, { attributes: true, attributeFilter: ['class'] })

// Clicou numa etiqueta dentro da página "Saiba Mais": abre a busca já com ela marcada
document.addEventListener('portfolio:search-tag', (e) => openSearch({ select: [e.detail.tag] }))

/* ---------------- Botão do HUD e barra da rota ---------------- */
$('#btn-search')?.addEventListener('click', (e) => {
  blurIfPointer(e)
  openSearch()
})

const bar = $('#route-bar')
const barText = bar?.querySelector('.route-text')
const btnGo = $('#route-go')
const btnStop = $('#route-stop')

/** Redesenha a barra da rota conforme o estado (rota traçada, piloto ligado, pausado…). */
function renderBar() {
  if (!bar) return
  bar.classList.toggle('hidden', !routeState.showing)
  if (!routeState.showing) return
  const done = routeState.total - routeState.remaining
  const status = routeState.active ? (routeState.paused ? 'Piloto pausado' : 'Piloto automático') : 'Rota traçada'
  barText.textContent = `${status} · ${done}/${routeState.total} recortes`
  btnGo.classList.toggle('hidden', routeState.active)
  btnStop.classList.toggle('hidden', !routeState.active)
}
onRouteChange(renderBar)
btnGo?.addEventListener('click', () => {
  if (!startAutopilot()) toast('O piloto automático só funciona com o jogo rodando e a bike livre.')
})
btnStop?.addEventListener('click', () => {
  stopAutopilot()
  toast('Você assumiu o controle. A rota continua traçada.')
})
$('#route-clear')?.addEventListener('click', () => {
  clearRoute()
  toast('Rota apagada.')
})
