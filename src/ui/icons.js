import iconTag from '../assets/ui/icons/tag.png'

/* ==========================================================================
   ÍCONES DA INTERFACE (no lugar dos antigos emojis)

   Os emojis de texto (🎮, 🏁, ✂, ♥, ▶, ✕, ←, ↗…) saíram da interface. No lugar deles:
   - imagens PNG da pasta src/assets/ui/icons (como o tag.png da busca por tags);
   - pequenos desenhos vetoriais (SVG) para setas, fechar, play/parar e link externo.

   Todos os SVGs abaixo são decorativos (aria-hidden): o texto do botão ou o aria-label
   é quem diz o que ele faz para os leitores de tela. A cor segue o texto (currentColor).

   Quem usa: search.js, detail.js, screens.js, resumo.js, viewer.js, pins.js, guide.js.
   Aparência: classe .ui-icon em src/styles/main.css.

   Onde mexer:
   - Trocar um SVG por imagem própria: troque a string do ícone por
     `<img src="${minhaImagem}" alt="" class="ui-icon">` (importe a imagem no topo).
   ========================================================================== */

/** Monta um SVG decorativo 24×24 com o desenho `d` (traço na cor do texto). */
const svg = (d, { fill = false } = {}) =>
  `<svg class="ui-icon" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false"${
    fill ? ' fill="currentColor"' : ' fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"'
  }><path d="${d}"/></svg>`

export const ICONS = {
  /** Fechar (×). */
  close: svg('M6 6l12 12M18 6L6 18'),
  /** Seta para a esquerda (voltar). */
  arrowLeft: svg('M19 12H5M11 6l-6 6 6 6'),
  /** Seta para a direita (avançar). */
  arrowRight: svg('M5 12h14M13 6l6 6-6 6'),
  /** Link externo (abre em outra página). */
  external: svg('M14 5h5v5M19 5l-8 8M18 14v5H5V6h5'),
  /** Voltar ao ponto anterior (seta curva). */
  undo: svg('M9 14L4 9l5-5M4 9h10a6 6 0 0 1 0 12h-3'),
  /** Play (piloto automático). */
  play: svg('M7 4.5v15l12-7.5z', { fill: true }),
  /** Parar (quadrado). */
  stop: svg('M6 6h12v12H6z', { fill: true }),
}

/** Endereço da imagem da etiqueta (botão "Buscar tags", título da busca e dica do guia). */
export const TAG_ICON_URL = iconTag

/**
 * <img> do ícone de etiqueta.
 * @param {string} [alt=''] texto alternativo ('' = decorativo, quando já há texto ao lado)
 * @param {number} [size=22] tamanho em px
 */
export const tagIconHTML = (alt = '', size = 22) =>
  `<img src="${iconTag}" alt="${alt}" width="${size}" height="${size}" class="btn-icon" style="vertical-align: middle;">`
