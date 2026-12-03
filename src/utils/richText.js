/* ==========================================================================
   TEXTO COM LINKS — transforma o mini-formato dos textos dos recortes em HTML seguro

   Nos arquivos de dados (src/data/experiencias.js e formacoes.js) um parágrafo pode ter
   links escritos assim:  [texto do link](https://endereço)
   - link externo:            [Ver site](https://exemplo.com)           → abre na janela de links do jogo
   - link para outro recorte: [veja também](#/saiba-mais/ux-minha-marca) → abre o "Saiba Mais" dele
   - arquivo do próprio site: [currículo](./docs/curriculo-marina-micas.pdf)

   Este módulo não depende de nada (nem do DOM, nem do three), por isso também roda no Node
   para testes. Quem usa: ui/detail.js (página "Saiba Mais"), ui/pins.js, ui/search.js.
   ========================================================================== */

/** Padrão do link no texto: [rótulo](endereço) — o endereço não pode ter espaço nem ")". */
const LINK_RE = /\[([^\]]+)\]\(([^)\s]+)\)/g

/**
 * Escapa os caracteres especiais do HTML (impede que um texto vire marcação).
 * @param {string} text
 * @returns {string}
 */
export function escapeHTML(text = '') {
  return String(text).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c])
}

/**
 * Diz se o endereço de um link é aceito. Só passam: https/http, mailto, tel,
 * caminhos do próprio site (./ ou /) e a rota interna #/saiba-mais/…
 * (assim um texto nunca consegue injetar "javascript:" ou outro esquema perigoso).
 * @param {string} url
 * @returns {boolean}
 */
export function isSafeUrl(url = '') {
  return /^(https?:\/\/|mailto:|tel:|\.\/|\/|#\/)/i.test(url)
}

/**
 * Se o endereço aponta para a página "Saiba Mais" de outro recorte, devolve o id dele.
 * @param {string} url ex.: '#/saiba-mais/ux-minha-marca'
 * @returns {string|null}
 */
export function detailIdFromUrl(url = '') {
  const m = /^#\/saiba-mais\/([^/?#\s]+)$/.exec(url)
  return m ? decodeURIComponent(m[1]) : null
}

/**
 * Remove o formato de link e deixa só o texto: "[Ver site](https://x.com)" → "Ver site".
 * Usado nos cartões 3D, na busca e em qualquer lugar que não mostra links clicáveis.
 * @param {string} text
 * @returns {string}
 */
export function stripMarkup(text = '') {
  return String(text).replace(LINK_RE, '$1')
}

/**
 * Converte um texto com [rótulo](endereço) em HTML seguro.
 * - todo o texto é escapado antes (nada do que está nos dados vira marcação);
 * - links internos ganham `data-detail="<id>"` (o clique troca para outro "Saiba Mais");
 * - links externos ganham `data-link-url` + `data-link-label` (o clique abre na janela de links);
 * - endereço inválido vira só o texto, sem link.
 * @param {string} text
 * @returns {string} HTML
 */
export function richToHTML(text = '') {
  let html = ''
  let last = 0
  for (const m of String(text).matchAll(LINK_RE)) {
    html += escapeHTML(text.slice(last, m.index))
    const [, label, url] = m
    const detailId = detailIdFromUrl(url)
    if (detailId) {
      html += `<a href="#/saiba-mais/${escapeHTML(encodeURIComponent(detailId))}" data-detail="${escapeHTML(detailId)}">${escapeHTML(label)}</a>`
    } else if (isSafeUrl(url)) {
      html += `<a href="${escapeHTML(url)}" data-link-url="${escapeHTML(url)}" data-link-label="${escapeHTML(label)}" target="_blank" rel="noopener noreferrer">${escapeHTML(label)}</a>`
    } else {
      html += escapeHTML(label)
    }
    last = m.index + m[0].length
  }
  return html + escapeHTML(text.slice(last))
}
