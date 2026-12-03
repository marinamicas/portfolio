/* ==========================================================================
   CAPAS — as imagens da esquerda de cada slide (src/assets/covers)

   O Vite lista todas as imagens da pasta na hora do build (import.meta.glob): basta
   colocar um arquivo em src/assets/covers/ e escrever o nome dele no campo `cover` do
   recorte (src/data/experiencias.js). Quem usa: utils/cards.js (cartão 3D),
   ui/detail.js (página "Saiba Mais"), ui/search.js (lista de resultados).
   ========================================================================== */

/** Mapa 'caminho → URL' de todas as capas (formatos aceitos: webp, png, jpg, jpeg, avif). */
const COVERS = import.meta.glob('../assets/covers/*.{webp,png,jpg,jpeg,avif}', { eager: true, import: 'default' })

/**
 * URL da capa de um recorte.
 * @param {string|null} file nome do arquivo (ex.: 'ux-minha-marca.webp'), igual ao campo `cover`
 * @returns {string|null} URL pronta para <img src> / new Image(), ou null se não existe
 */
export const coverUrl = (file) => (file ? (COVERS[`../assets/covers/${file}`] ?? null) : null)
