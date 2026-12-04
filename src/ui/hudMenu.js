/* ==========================================================================
   MENU RECOLHÍVEL DO TOPO (celular e computador)

   Um único botão "Menu" (#btn-menu) recolhe e expande os botões de ação do topo.
   O estado é um só (.hud-actions.is-collapsed); o CSS decide o que some em cada tamanho de tela:

   - Celular (até 600 px): recolhido, ficam à vista Menu, Inventário e Buscar tags. Os secundários
     (Rebobinar, Ajuda, Botões e Som, dentro dos blocos .hud-more do index.html) aparecem ao tocar
     em "Menu". Recolhido, o contador de visitantes do cabeçalho também se esconde. Começa recolhido.
   - Computador (acima de 600 px): recolhido, fica só o botão Menu (e a barra da rota, se houver
     uma rota traçada), ocupando o mínimo de espaço. Começa aberto, como sempre foi, e a última
     escolha fica guardada no localStorage para a próxima visita.

   Estados: .hud-actions.is-collapsed (recolhido) e body.hud-collapsed (para o CSS do cabeçalho).
   aria-expanded do botão Menu acompanha o estado (leitores de tela).

   Quem usa: main.js (só importa). Aparência: bloco "Menu recolhível" em src/styles/main.css.

   Onde mexer:
   - Quais botões ficam escondidos no celular: mova-os para dentro/fora de .hud-more no index.html.
   - Começar aberto no celular: troque START_OPEN_MOBILE para true.
   - Começar recolhido no computador: troque START_OPEN_DESKTOP para false.
   ========================================================================== */

/** true = no celular o menu já começa aberto. */
const START_OPEN_MOBILE = false
/** true = no computador o menu começa aberto (se a pessoa ainda não escolheu antes). */
const START_OPEN_DESKTOP = true
/** Mesmo limite do CSS (@media (max-width: 600px)). */
const MOBILE = window.matchMedia('(max-width: 600px)')
/** Chave do localStorage com a última escolha no computador ('1' aberto, '0' recolhido). */
const DESKTOP_KEY = 'mmj-portfolio:menu-computador-aberto'

const box = document.querySelector('.hud-actions')
const toggle = document.querySelector('#btn-menu')

// Lê/grava a escolha do computador sem quebrar se o localStorage estiver bloqueado (modo privado)
const desktopPref = {
  /** @returns {boolean} */
  get: () => {
    try {
      const v = localStorage.getItem(DESKTOP_KEY)
      return v === null ? START_OPEN_DESKTOP : v === '1'
    } catch {
      return START_OPEN_DESKTOP
    }
  },
  /** @param {boolean} open */
  set: (open) => {
    try {
      localStorage.setItem(DESKTOP_KEY, open ? '1' : '0')
    } catch {
      // sem storage: a escolha vale só nesta visita
    }
  },
}

/**
 * Abre/fecha o menu (sem argumento, inverte).
 * @param {boolean} [open]
 */
export function setHudMenu(open = box.classList.contains('is-collapsed')) {
  box.classList.toggle('is-collapsed', !open)
  document.body.classList.toggle('hud-collapsed', !open)
  toggle.setAttribute('aria-expanded', String(open))
  toggle.title = open ? 'Recolher o menu' : 'Expandir o menu'
}

/** Estado inicial de cada tamanho de tela. */
const startOpen = () => (MOBILE.matches ? START_OPEN_MOBILE : desktopPref.get())

if (box && toggle) {
  setHudMenu(startOpen())
  toggle.addEventListener('click', () => {
    setHudMenu()
    if (!MOBILE.matches) desktopPref.set(!box.classList.contains('is-collapsed'))
  })
  // Girou o celular / redimensionou a janela e passou do limite: volta ao estado inicial daquele tamanho
  MOBILE.addEventListener('change', () => setHudMenu(startOpen()))
  // Escolheu uma opção dentro do menu (menos Rebobinar, que abre o próprio submenu): o menu recolhe sozinho no celular
  box.addEventListener('click', (e) => {
    const btn = e.target.closest('.hud-more button')
    if (!btn || btn.id === 'btn-rewind' || !MOBILE.matches) return
    setHudMenu(false)
    // pelo teclado: o foco volta para o botão Menu (o botão clicado sumiu), a não ser que uma janela tenha aberto
    if (e.detail === 0 && (document.activeElement === btn || document.activeElement === document.body)) toggle.focus()
  })
  // Esc com o menu aberto (e nenhuma janela aberta), no celular: recolhe e devolve o foco ao botão Menu
  box.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape' || box.classList.contains('is-collapsed') || !MOBILE.matches) return
    if (box.querySelector('.rewind.open')) return // o submenu do Rebobinar fecha primeiro (screens.js)
    setHudMenu(false)
    toggle.focus()
  })
}
