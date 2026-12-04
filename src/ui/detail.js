import { GROUPS, ITEMS, itemsOfStreet } from '../data/level.js'
import { markLink, state } from '../core/state.js'
import { coverUrl } from '../utils/covers.js'
import { escapeHTML, richToHTML } from '../utils/richText.js'
import { toast } from './effects.js'
import { ui } from './modal.js'
import { ICONS } from './icons.js'
import { restoreFocus, trapFocus, usedKeyboard } from './a11y.js'

/* ==========================================================================
   PÁGINA "SAIBA MAIS" (montada dinamicamente a partir dos dados)

   Depois que a bike explode um recorte, o botão "Saiba Mais" (na janela presa no chão, na
   janela do recorte e na busca) abre esta página em tela cheia, com TUDO o que está no slide:
   - a capa (a imagem da esquerda do slide) — nas Formações, um emblema desenhado;
   - título, data, instituição, categoria e TODAS as etiquetas;
   - todo o texto, com os links clicáveis; e os botões de link do slide;
   - atalhos para experiências relacionadas e para o recorte anterior/próximo da mesma rua
     (a rua vai do mais recente ao mais antigo: "←" = mais recente, "→" = mais antigo).
   Nada é escrito aqui à mão: a página é gerada de src/data/experiencias.js e formacoes.js.
   Por isso, ao editar um recorte nesses arquivos, a página dele muda sozinha.

   Endereço próprio: abrir uma página muda o endereço para  #/saiba-mais/<id>  (ex.:
   .../portfolio/#/saiba-mais/ux-minha-marca). Esse link pode ser compartilhado: quem abri-lo cai
   direto na página. O botão "voltar" do navegador/celular fecha a página e devolve ao jogo.
   (É um endereço com #, para funcionar no GitHub Pages sem servidor.)

   Convivência com o resto:
   - o jogo congela enquanto a página está aberta (ui.detailOpen, como no visualizador de links);
   - links externos dentro da página abrem no visualizador em tela cheia (viewer.js), por cima desta página;
   - Esc fecha a página (o visualizador, se estiver aberto, fecha primeiro).

   Depende de: level.js (ITEMS, GROUPS, itemsOfStreet), state.js (markLink), covers.js, richText.js,
   effects.js (toast) e modal.js (flag ui.detailOpen).
   Quem usa: main.js importa este arquivo (instala os escutadores); pins.js, screens.js e search.js
   só precisam de um link com `data-detail="<id>"`: o clique é tratado aqui.
   Aparência: bloco "Página Saiba Mais" em src/styles/main.css.

   Onde mexer:
   - Textos e ordem dos blocos da página → pageHTML().
   - O que cada recorte mostra → os arquivos de dados (não este).
   ========================================================================== */

/** Prefixo do endereço de cada página. */
const PREFIX = '#/saiba-mais/'
/** Recortes que têm página "Saiba Mais" (o primeiro, "Sobre", usa a janela da foto). */
const PAGES = new Map(ITEMS.filter((it) => it.kind !== 'intro').map((it) => [it.id, it]))

/** Endereço (hash) da página de um recorte. */
export const detailHash = (id) => `${PREFIX}${encodeURIComponent(id)}`
/** Id do recorte indicado no endereço atual, ou null. */
const idFromHash = () => (location.hash.startsWith(PREFIX) ? decodeURIComponent(location.hash.slice(PREFIX.length)) : null)

/* ---------------- Estrutura (criada uma vez, começa escondida) ---------------- */
const root = document.createElement('section')
root.className = 'detail hidden'
root.setAttribute('role', 'dialog')
root.setAttribute('aria-modal', 'true')
root.setAttribute('aria-label', 'Saiba Mais')
document.body.appendChild(root)

/** Título da aba antes de abrir a página (restaurado ao fechar). */
let baseTitle = document.title
/** Quem tinha o foco antes de abrir (o foco volta para lá ao fechar). */
let returnFocus = null
/** Solta o foco preso na página (a11y.js); null enquanto fechada. */
let releaseTrap = null
/** Id aberto agora (ou null). */
let currentId = null
/** true se abrimos a página empurrando uma entrada no histórico (fechar = voltar uma entrada). */
let pushed = false

/** Botão de uma etiqueta (clicar procura os recortes com a mesma etiqueta). */
const chip = (tag) => `<button type="button" class="chip" data-tag="${escapeHTML(tag)}">${escapeHTML(tag)}</button>`

/**
 * HTML da página de um recorte.
 * @param {object} it item de ITEMS
 * @returns {string}
 */
function pageHTML(it) {
  const url = coverUrl(it.cover)
  const media = url
    ? `<img src="${escapeHTML(url)}" alt="Capa: ${escapeHTML(it.title)}" decoding="async">`
    : `<div class="detail-emblem" role="img" aria-label="${escapeHTML(it.emblem ?? it.title)}"><strong>${escapeHTML(it.emblem ?? it.title)}</strong><span>Formação · ${escapeHTML(it.date)}</span></div>`
  const paragraphs = (it.paragraphs.length ? it.paragraphs : [it.body]).map((p) => `<p>${richToHTML(p)}</p>`).join('')
  const meta = [it.date, it.institution].filter(Boolean).map(escapeHTML).join(' · ')
  const links = it.links
    .map((l) => `<a class="btn" href="${escapeHTML(l.url)}" data-link-id="${escapeHTML(it.id)}">${escapeHTML(l.label)} ${ICONS.external}</a>`)
    .join('')
  const related = it.related
    .map((id) => PAGES.get(id))
    .filter(Boolean)
    .map((r) => `<a class="btn ghost" href="${detailHash(r.id)}" data-detail="${escapeHTML(r.id)}">${escapeHTML(r.short)}</a>`)
    .join('')
  // anterior / próximo na mesma rua, que está em ordem cronológica decrescente:
  // "←" leva ao recorte MAIS RECENTE (o anterior na rua) e "→" ao MAIS ANTIGO (o próximo na rua)
  const street = itemsOfStreet(it.group)
  const at = street.findIndex((s) => s.id === it.id)
  const nav = (other, label, hint) =>
    other ? `<a class="btn ghost" href="${detailHash(other.id)}" data-detail="${escapeHTML(other.id)}" title="${hint}" aria-label="${hint}: ${escapeHTML(other.short)}">${label} ${escapeHTML(other.short)}</a>` : ''
  return `
    <header class="detail-bar">
      <button type="button" class="detail-back" data-detail-close>${ICONS.arrowLeft} Voltar ao jogo</button>
      <span class="detail-crumb">${escapeHTML(GROUPS[it.group].label)}</span>
      <button type="button" class="detail-copy" data-detail-copy>Copiar link</button>
    </header>
    <article class="detail-page">
      <figure class="detail-media">${media}</figure>
      <div class="detail-text">
        <p class="tag">${escapeHTML(GROUPS[it.group].label)}</p>
        <h1>${escapeHTML(it.title)}</h1>
        ${meta ? `<p class="detail-meta">${meta}</p>` : ''}
        <div class="detail-tags" aria-label="Etiquetas">${it.tags.map(chip).join('')}</div>
        <div class="detail-body">${paragraphs}</div>
        ${links ? `<div class="actions">${links}</div>` : ''}
        ${related ? `<h2>Veja também</h2><div class="actions">${related}</div>` : ''}
        <nav class="detail-nav actions" aria-label="Outros recortes desta rua">${nav(street[at - 1], ICONS.arrowLeft, 'Mais recente')}${nav(street[at + 1], ICONS.arrowRight, 'Mais antigo')}</nav>
      </div>
    </article>`
}

/* ---------------- Abrir / fechar ---------------- */

/**
 * Abre a página "Saiba Mais" de um recorte.
 * - Se já há uma página aberta (atalho "Veja também"), troca o conteúdo sem criar outra entrada no histórico.
 * - Registra o "saiba mais" como visitado (aparece no Inventário), se o recorte já foi conquistado.
 * @param {string} id id do recorte (ex.: 'ux-minha-marca')
 * @param {object} [o]
 * @param {boolean} [o.fromHash=false] true quando a abertura veio do endereço/histórico (não mexe no histórico)
 * @returns {boolean} false se o id não tem página
 */
export function openDetail(id, { fromHash = false } = {}) {
  const it = PAGES.get(id)
  if (!it) return false
  if (!ui.detailOpen) {
    returnFocus = document.activeElement
    baseTitle = document.title
    releaseTrap = trapFocus(root) // Tab / Shift+Tab ficam dentro da página
  }
  root.innerHTML = pageHTML(it)
  root.scrollTop = 0
  root.classList.remove('hidden')
  ui.detailOpen = true
  currentId = id
  document.title = `${it.title} — Marina Micas Jardim`
  if (!fromHash) {
    if (pushed) history.replaceState({ detail: id }, '', detailHash(id)) // troca de página: não empilha histórico
    else {
      history.pushState({ detail: id }, '', detailHash(id))
      pushed = true
    }
  }
  if (state.collected.includes(id)) markLink(id)
  root.querySelector('.detail-back')?.focus({ preventScroll: true })
  return true
}

/**
 * Fecha a página e devolve o jogador ao jogo, exatamente onde estava.
 * @param {boolean} [fromHistory=false] true quando fechou pelo botão "voltar" do navegador/celular
 */
export function closeDetail(fromHistory = false) {
  if (!ui.detailOpen) return
  ui.detailOpen = false
  root.classList.add('hidden')
  root.innerHTML = '' // libera a imagem da memória
  document.title = baseTitle
  currentId = null
  if (!fromHistory) {
    if (pushed) history.back()
    else history.replaceState(null, '', location.pathname + location.search) // abriu direto pelo link: só limpa o endereço
  }
  pushed = false
  releaseTrap?.()
  releaseTrap = null
  // Teclado: o foco volta para quem abriu a página. Mouse/toque: só solta o foco (o teclado volta para a bike)
  if (usedKeyboard()) restoreFocus(returnFocus)
  else document.activeElement?.blur?.()
}

/* ---------------- Eventos ---------------- */

// Qualquer elemento com data-detail="<id>" (janela presa no chão, janela do recorte, busca, "Veja também")
// abre a página. Fase de captura + preventDefault: o endereço #/… é gravado por openDetail, não pelo navegador.
document.addEventListener(
  'click',
  (e) => {
    const el = e.target.closest?.('[data-detail]')
    if (!el) return
    e.preventDefault()
    if (ui.isOpen) ui.close() // veio de dentro de uma janela: ela fecha antes
    openDetail(el.dataset.detail)
  },
  true,
)

root.addEventListener('click', (e) => {
  if (e.target.closest('[data-detail-close]')) return closeDetail()
  if (e.target.closest('[data-detail-copy]')) {
    const link = new URL(detailHash(currentId), location.href).href
    navigator.clipboard?.writeText(link).then(
      () => toast('Link copiado!'),
      () => toast(link, 6),
    )
    return
  }
  const tag = e.target.closest('[data-tag]')
  if (tag) {
    closeDetail()
    document.dispatchEvent(new CustomEvent('portfolio:search-tag', { detail: { tag: tag.dataset.tag } })) // a busca (search.js) abre com a etiqueta marcada
    return
  }
  const link = e.target.closest('[data-link-id]')
  if (link) markLink(link.dataset.linkId) // o visualizador abre o link; aqui só registramos a visita
})

// Esc fecha a página (fase de captura, antes da janela flutuante). O visualizador de links, se aberto, fecha primeiro.
addEventListener(
  'keydown',
  (e) => {
    if (!ui.detailOpen || ui.viewerOpen || e.code !== 'Escape') return
    e.stopImmediatePropagation()
    closeDetail()
  },
  true,
)

// Botão "voltar"/"avançar" do navegador e do celular: o endereço manda. Entradas de histórico do
// visualizador de links não mudam o endereço, então não afetam esta página.
addEventListener('popstate', () => {
  const id = idFromHash()
  if (id && PAGES.has(id)) {
    if (currentId !== id) openDetail(id, { fromHash: true })
  } else if (ui.detailOpen) closeDetail(true)
})

// Abriu o site direto num link #/saiba-mais/<id>: mostra a página logo de cara
{
  const id = idFromHash()
  if (id && PAGES.has(id)) openDetail(id, { fromHash: true })
}
