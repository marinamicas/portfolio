/* ==========================================================================
   ACESSIBILIDADE: foco preso nas janelas (focus trap) e volta do foco

   Papel deste arquivo:
   - trapFocus(el): enquanto uma janela (modal, página "Saiba Mais", visualizador de
     links) estiver aberta, Tab e Shift+Tab circulam SÓ dentro dela. Se uma janela abrir
     por cima de outra, só a de cima prende o foco (pilha); ao fechar, a de baixo volta.
   - usedKeyboard(): diz se a última interação foi pelo teclado. As janelas usam isso
     para devolver o foco ao botão que as abriu (teclado) ou simplesmente soltá-lo
     (mouse/toque, para o teclado continuar pilotando a bike, como antes).

   Sem dependências. Quem usa: modal.js, detail.js, viewer.js, screens.js, guide.js,
   controls.js, audio.js.
   ========================================================================== */

/** Elementos que recebem foco pelo Tab. */
const FOCUSABLE = [
  'a[href]',
  'button:not([disabled])',
  'input:not([disabled])',
  'select:not([disabled])',
  'textarea:not([disabled])',
  'iframe',
  'audio[controls]',
  'video[controls]',
  'summary',
  '[tabindex]:not([tabindex="-1"])',
].join(',')

/** Lista, na ordem do Tab, os elementos focáveis e visíveis dentro de `root`. */
export function focusables(root) {
  return [...root.querySelectorAll(FOCUSABLE)].filter((el) => el.getClientRects().length > 0 && !el.closest('[inert], [hidden]'))
}

/** Pilha de janelas abertas que prendem o foco (a última é a de cima). */
const stack = []

/**
 * Prende o foco dentro de `root` até a função devolvida ser chamada.
 * @param {HTMLElement} root
 * @returns {() => void} solta o foco
 */
export function trapFocus(root) {
  stack.push(root)
  return () => {
    const i = stack.lastIndexOf(root)
    if (i >= 0) stack.splice(i, 1)
  }
}

addEventListener(
  'keydown',
  (e) => {
    if (e.key !== 'Tab' || !stack.length) return
    const root = stack[stack.length - 1]
    const list = focusables(root)
    if (!list.length) {
      e.preventDefault()
      return
    }
    const first = list[0]
    const last = list[list.length - 1]
    const active = document.activeElement
    if (!root.contains(active)) {
      e.preventDefault()
      ;(e.shiftKey ? last : first).focus()
    } else if (e.shiftKey && active === first) {
      e.preventDefault()
      last.focus()
    } else if (!e.shiftKey && active === last) {
      e.preventDefault()
      first.focus()
    }
  },
  true,
)

/* ---------------- Teclado ou ponteiro? ---------------- */
let keyboard = false
addEventListener('keydown', (e) => {
  if (e.key === 'Tab' || e.key === 'Enter' || e.key === ' ' || e.key === 'Escape') keyboard = true
}, true)
addEventListener('pointerdown', () => (keyboard = false), true)

/** true se a pessoa está navegando pelo teclado (última interação foi Tab/Enter/Espaço/Esc). */
export const usedKeyboard = () => keyboard

/**
 * Para botões do topo: depois de um clique de MOUSE/TOQUE, tira o foco (o teclado volta para a bike).
 * Ativado pelo teclado (Enter/Espaço, e.detail === 0), o foco fica onde está.
 * @param {MouseEvent} e
 */
export function blurIfPointer(e) {
  if (e.detail !== 0) e.currentTarget?.blur?.()
}

/**
 * Devolve o foco a `el` (se ainda estiver na página e visível) ou, se não der, só solta o foco atual.
 * @param {Element|null} el
 */
export function restoreFocus(el) {
  if (el && el !== document.body && el.isConnected && el.getClientRects().length) el.focus({ preventScroll: true })
  else document.activeElement?.blur?.()
}
