/* ==========================================================================
   MENU RECOLHÍVEL DO TOPO (celular)

   No celular (até 600 px de largura) os botões de ação ocupavam duas linhas por cima do jogo.
   Agora só ficam à vista: Menu, Inventário e Buscar tags. Os secundários (Rebobinar, Ajuda,
   Botões e Som, dentro dos blocos .hud-more do index.html) começam recolhidos e aparecem ao
   tocar em "Menu". Recolhido, o contador de visitantes do cabeçalho também se esconde.

   No computador o botão Menu nem aparece e tudo continua visível como antes (só CSS).

   Estados: .hud-actions.is-collapsed (recolhido) e body.hud-collapsed (para o CSS do cabeçalho).
   aria-expanded do botão Menu acompanha o estado (leitores de tela).

   Quem usa: main.js (só importa). Aparência: bloco "Menu recolhível" em src/styles/main.css.

   Onde mexer:
   - Quais botões ficam escondidos: mova-os para dentro/fora de .hud-more no index.html.
   - Começar aberto no celular: troque START_OPEN para true.
   ========================================================================== */

/** true = no celular o menu já começa aberto. */
const START_OPEN = false

const box = document.querySelector('.hud-actions')
const toggle = document.querySelector('#btn-menu')

/**
 * Abre/fecha o menu (sem argumento, inverte).
 * @param {boolean} [open]
 */
export function setHudMenu(open = box.classList.contains('is-collapsed')) {
  box.classList.toggle('is-collapsed', !open)
  document.body.classList.toggle('hud-collapsed', !open)
  toggle.setAttribute('aria-expanded', String(open))
}

if (box && toggle) {
  setHudMenu(START_OPEN)
  toggle.addEventListener('click', () => setHudMenu())
  // Escolheu uma opção dentro do menu (menos Rebobinar, que abre o próprio submenu): o menu recolhe sozinho no celular
  box.addEventListener('click', (e) => {
    const btn = e.target.closest('.hud-more button')
    if (!btn || btn.id === 'btn-rewind' || getComputedStyle(toggle).display === 'none') return
    setHudMenu(false)
    // pelo teclado: o foco volta para o botão Menu (o botão clicado sumiu), a não ser que uma janela tenha aberto
    if (e.detail === 0 && (document.activeElement === btn || document.activeElement === document.body)) toggle.focus()
  })
  // Esc com o menu aberto (e nenhuma janela aberta): recolhe e devolve o foco ao botão Menu
  box.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape' || box.classList.contains('is-collapsed') || getComputedStyle(toggle).display === 'none') return
    if (box.querySelector('.rewind.open')) return // o submenu do Rebobinar fecha primeiro (screens.js)
    setHudMenu(false)
    toggle.focus()
  })
}
