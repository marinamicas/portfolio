import { GROUPS, ITEMS, mostRecentFirst } from '../data/level.js'
import { state } from '../core/state.js'
import { escapeHTML } from '../utils/richText.js'
import { buildTagIndex, filterGroups, matchItems, normalize } from '../utils/tagIndex.js'
import { clearRoute, onRouteChange, routeState, showRoute, startAutopilot, stopAutopilot } from '../world/autopilot.js'
import { toast } from './effects.js'
import { ui } from './modal.js'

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

   As etiquetas vêm dos próprios recortes (campo `tags` em src/data/experiencias.js e formacoes.js):
   etiqueta nova aparece aqui sozinha. A escolha fica guardada enquanto a página estiver aberta.

   Depende de: level.js (ITEMS, GROUPS, mostRecentFirst), state.js (o que já foi conquistado), tagIndex.js,
   world/autopilot.js (rota e piloto), modal.js (a janela) e effects.js (avisos).
   Quem usa: main.js (só importa este arquivo, que se liga sozinho ao botão e à barra).
   Aparência: blocos "Busca por tags" e "Barra da rota" em src/styles/main.css.

   Onde mexer:
   - Textos da janela → shellHTML().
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

/** Ids dos recortes que combinam com as etiquetas escolhidas. */
const matched = () => matchItems(index, selected, mode)
/** Nome bonito de uma etiqueta (como está escrita nos dados). */
const nameOf = (key) => index.byKey.get(key)?.name ?? key

/* ---------------- Janela de busca ---------------- */

/** Esqueleto da janela (as listas são preenchidas por renderGroups e refresh). */
function shellHTML() {
  return `<div class="search-ui">
    <p class="tag">Busca</p>
    <h2>Buscar por tags</h2>
    <p class="search-help">Escolha etiquetas para ver quais recortes combinam. O jogo traça o caminho até eles no mapa e, se você quiser, a bike vai sozinha, explodindo todos pelo caminho.</p>
    <label class="search-filter">
      <span class="sr-only">Filtrar etiquetas</span>
      <input type="search" placeholder="Filtrar etiquetas (ex.: saúde, figma, 2025)" autocomplete="off" spellcheck="false" value="${escapeHTML(query)}">
    </label>
    <div class="search-mode" role="group" aria-label="Como combinar as etiquetas escolhidas">
      <button type="button" data-mode="or">Qualquer uma</button>
      <button type="button" data-mode="and">Todas juntas</button>
    </div>
    <div class="search-selected" aria-live="polite"></div>
    <div class="search-groups"></div>
    <p class="search-summary" aria-live="polite"></p>
    <ul class="search-results"></ul>
    <div class="actions search-actions">
      <button type="button" class="btn" data-search-go>▶ Piloto automático</button>
      <button type="button" class="btn" data-search-route>Traçar rota</button>
      <button type="button" class="btn ghost" data-search-clear>Limpar escolha</button>
    </div>
  </div>`
}

/** Preenche as listas de etiquetas por grupo (refeito só quando o texto do filtro muda). */
function renderGroups() {
  const groups = filterGroups(index, query)
  els.groups.innerHTML = groups.length
    ? groups
        .map(
          (g) => `<section class="search-group">
            <h3>${escapeHTML(g.label)}</h3>
            <div class="chips">${g.tags
              .map((t) => `<button type="button" class="chip" data-key="${escapeHTML(t.key)}" aria-pressed="${selected.has(t.key)}">${escapeHTML(t.name)} <small>${t.count}</small></button>`)
              .join('')}</div>
          </section>`,
        )
        .join('')
    : '<p class="search-empty">Nenhuma etiqueta com esse texto.</p>'
}

/** Atualiza tudo o que depende da escolha: etiquetas marcadas, resumo, lista de recortes e botões. */
function refresh() {
  if (!els) return
  // botões das etiquetas e do modo
  els.groups.querySelectorAll('.chip[data-key]').forEach((b) => b.setAttribute('aria-pressed', String(selected.has(b.dataset.key))))
  els.root.querySelectorAll('[data-mode]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.mode === mode)))
  // etiquetas escolhidas (com × para tirar)
  els.selected.innerHTML = selected.size
    ? [...selected].map((k) => `<button type="button" class="chip on" data-unselect="${escapeHTML(k)}" aria-label="Tirar ${escapeHTML(nameOf(k))}">${escapeHTML(nameOf(k))} ×</button>`).join('')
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
      : 'Nenhum recorte combina com essa escolha. Tente "Qualquer uma" ou tire uma etiqueta.'
  els.results.innerHTML = found
    .map((it) => {
      const got = state.collected.includes(it.id)
      return `<li class="${got ? 'got' : ''}">
        <span><strong>${escapeHTML(it.short)}</strong><small>${escapeHTML(GROUPS[it.group].label)} · ${escapeHTML(it.date)}</small></span>
        ${got ? `<a class="btn" href="#/saiba-mais/${encodeURIComponent(it.id)}" data-detail="${escapeHTML(it.id)}">Saiba Mais</a>` : '<em>no mapa</em>'}
      </li>`
    })
    .join('')
  // sem recorte de pé não há rota para traçar
  els.root.querySelectorAll('[data-search-go],[data-search-route]').forEach((b) => (b.disabled = pending.length === 0))
  els.root.querySelector('[data-search-clear]').disabled = selected.size === 0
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
    summary: root.querySelector('.search-summary'),
    results: root.querySelector('.search-results'),
  }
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
    return refresh()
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
})
// Fechou a janela: solta as referências aos elementos (a próxima abertura cria tudo de novo)
const modalEl = $('#modal')
new MutationObserver(() => {
  if (modalEl.classList.contains('hidden')) els = null
}).observe(modalEl, { attributes: true, attributeFilter: ['class'] })

// Clicou numa etiqueta dentro da página "Saiba Mais": abre a busca já com ela marcada
document.addEventListener('portfolio:search-tag', (e) => openSearch({ select: [e.detail.tag] }))

/* ---------------- Botão do HUD e barra da rota ---------------- */
$('#btn-search')?.addEventListener('click', () => openSearch())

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
  const status = routeState.active ? (routeState.paused ? '⏸ Piloto pausado' : '🚲 Piloto automático') : '📍 Rota traçada'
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
