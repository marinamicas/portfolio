import { CARD, PALETTE } from '../data/level.js'
import { displayTags } from './tagIndex.js'
import { stripMarkup } from './richText.js'
import { coverUrl } from './covers.js'
import { roundRectPath, toTexture, wrapText } from './textures.js'

/* ==========================================================================
   CARTÕES 3D DAS EXPERIÊNCIAS E FORMAÇÕES — desenhados por código

   Cada recorte das ruas é um cartão desenhado aqui, num <canvas>, a partir dos dados
   (src/data/experiencias.js e formacoes.js). Nenhuma imagem de recorte pronta é usada:
   o cartão é papel branco de cantos arredondados com borda lilás (o mesmo visual do cartão
   de perfil da Marina), com:
   1. o título (campo `short` ou `title`), até 3 linhas;
   2. a CAPA (imagem da esquerda do slide, src/assets/covers); nas Formações, sem imagem,
      um emblema desenhado com a sigla da instituição;
   3. etiquetas em "pílulas": a primeira, com contorno, é a data; depois as etiquetas da busca;
   4. um resumo de até 4 linhas;
   5. o botão contornado "Atropele para saber mais".

   O desenho usa uma grade de 285 × 540 unidades (CARD.unitW × CARD.unitH em data/level.js),
   ampliada por RESOLUTION. A capa carrega depois: o cartão aparece na hora (com um espaço
   lilás) e é redesenhado quando a imagem chega.

   Depende de: data/level.js (PALETTE, CARD), utils/textures.js, tagIndex.js, richText.js, covers.js.
   Quem usa: world/totems.js (cria e libera a textura de cada cartão conforme a bike se aproxima).

   Onde mexer:
   - RESOLUTION: nitidez do cartão (1,6 = 456 × 864 px; maior = mais nítido e mais memória).
   - drawCard: posições, fontes e cores (tudo em unidades da grade 285 × 540).
   - MAX_TITLE_LINES / MAX_PILL_ROWS / MAX_TEXT_LINES: quanto cabe de cada parte.
   ========================================================================== */

/** Pixels do canvas por unidade da grade (1,6 → canvas de 456 × 864 px). */
const RESOLUTION = 1.6
const { unitW: W, unitH: H } = CARD
/** Margem lateral do conteúdo, em unidades. */
const PAD = 16
/** Quantas linhas cabem em cada parte do cartão. */
const MAX_TITLE_LINES = 3
const MAX_PILL_ROWS = 2
const MAX_TEXT_LINES = 4
/** Altura da capa em unidades (a proporção das capas é ≈ 1,3 : 1 → 281 × 215). */
const COVER_H = 215

/**
 * Limita o texto a `max` linhas; se passar, a última linha termina em "…".
 * @param {CanvasRenderingContext2D} ctx contexto com a fonte já definida
 * @param {string[]} lines linhas já quebradas por wrapText
 * @param {number} max máximo de linhas
 * @param {number} maxWidth largura máxima da linha, em unidades
 * @returns {string[]}
 */
function clampLines(ctx, lines, max, maxWidth) {
  if (lines.length <= max) return lines
  const out = lines.slice(0, max)
  let last = out[max - 1]
  while (last && ctx.measureText(`${last}…`).width > maxWidth) last = last.slice(0, -1).trimEnd()
  out[max - 1] = `${last}…`
  return out
}

/**
 * Gera números "aleatórios" sempre iguais para o mesmo texto (o cartão não muda de aparência
 * toda vez que é redesenhado). Usado só nos triângulos de colagem.
 * @param {string} seed texto de origem (id do recorte)
 * @returns {() => number} função que devolve um número entre 0 e 1 a cada chamada
 */
function seeded(seed) {
  let h = 2166136261
  for (const ch of seed) h = Math.imul(h ^ ch.charCodeAt(0), 16777619)
  return () => {
    h = Math.imul(h ^ (h >>> 15), 2246822507)
    h = Math.imul(h ^ (h >>> 13), 3266489909)
    h ^= h >>> 16
    return (h >>> 0) / 4294967296
  }
}

/**
 * Desenha espalhados alguns triângulos de colagem dentro de uma área (clipada por quem chama).
 * @param {CanvasRenderingContext2D} ctx
 * @param {number} x área: canto superior esquerdo
 * @param {number} y
 * @param {number} w
 * @param {number} h
 * @param {string} seed texto que fixa o desenho
 * @param {string[]} colors cores possíveis dos triângulos
 * @param {number} [count=9] quantidade
 */
function collageTriangles(ctx, x, y, w, h, seed, colors, count = 9) {
  const rnd = seeded(seed)
  for (let i = 0; i < count; i++) {
    const cx = x + rnd() * w
    const cy = y + rnd() * h
    const s = 18 + rnd() * 46
    const a = rnd() * Math.PI * 2
    ctx.fillStyle = colors[i % colors.length]
    ctx.globalAlpha = 0.55
    ctx.beginPath()
    for (let k = 0; k < 3; k++) {
      const ang = a + (k * Math.PI * 2) / 3 + (rnd() - 0.5) * 0.6
      ctx.lineTo(cx + Math.cos(ang) * s, cy + Math.sin(ang) * s)
    }
    ctx.closePath()
    ctx.fill()
  }
  ctx.globalAlpha = 1
}

/**
 * Desenha o emblema das Formações (sem imagem de capa): fundo escuro com triângulos
 * roxos, a sigla da instituição em letras grandes e o ano.
 * @param {CanvasRenderingContext2D} ctx
 * @param {number} y topo da área do emblema
 * @param {object} item recorte (usa emblem, institution, date, id)
 */
function drawEmblem(ctx, y, item) {
  ctx.save()
  ctx.beginPath()
  ctx.rect(2, y, W - 4, COVER_H)
  ctx.clip()
  ctx.fillStyle = PALETTE.ink
  ctx.fillRect(2, y, W - 4, COVER_H)
  collageTriangles(ctx, 2, y, W - 4, COVER_H, item.id, [PALETTE.purple, PALETTE.violet, PALETTE.lilac], 8)
  // sigla: a fonte encolhe até a palavra mais larga caber
  const text = (item.emblem ?? item.institution ?? '').toUpperCase()
  const words = text.split(' ')
  let size = 54
  ctx.font = `900 ${size}px "Arial Black", Impact, sans-serif`
  while (size > 18 && Math.max(...words.map((w) => ctx.measureText(w).width)) > W - 2 * PAD - 8) {
    size -= 2
    ctx.font = `900 ${size}px "Arial Black", Impact, sans-serif`
  }
  ctx.fillStyle = '#ffffff'
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  const lh = size * 1.05
  const cy = y + COVER_H / 2 - 8
  words.forEach((w, i) => ctx.fillText(w, W / 2, cy + (i - (words.length - 1) / 2) * lh))
  ctx.fillStyle = PALETTE.lilac
  ctx.font = '700 16px system-ui, sans-serif'
  ctx.fillText(`FORMAÇÃO · ${item.date}`, W / 2, y + COVER_H - 22)
  ctx.restore()
}

/**
 * Desenha a capa (imagem) recortada para preencher a área, ou um espaço lilás enquanto carrega.
 * @param {CanvasRenderingContext2D} ctx
 * @param {number} y topo da área da capa
 * @param {HTMLImageElement|null} img imagem já carregada (ou null)
 * @param {string} seed id do recorte (fixa os triângulos do espaço lilás)
 */
function drawCover(ctx, y, img, seed) {
  ctx.save()
  ctx.beginPath()
  ctx.rect(2, y, W - 4, COVER_H)
  ctx.clip()
  ctx.fillStyle = PALETTE.lilac
  ctx.fillRect(2, y, W - 4, COVER_H)
  if (img?.complete && img.naturalWidth) {
    // "cover": preenche a área toda, cortando o excesso, centralizado
    const scale = Math.max((W - 4) / img.naturalWidth, COVER_H / img.naturalHeight)
    const dw = img.naturalWidth * scale
    const dh = img.naturalHeight * scale
    ctx.drawImage(img, 2 + (W - 4 - dw) / 2, y + (COVER_H - dh) / 2, dw, dh)
  } else {
    collageTriangles(ctx, 2, y, W - 4, COVER_H, seed, [PALETTE.purple, PALETTE.violet, '#ffffff'], 7)
  }
  ctx.restore()
  // pequeno triângulo de colagem sobre o canto da capa (detalhe do estilo recortado)
  ctx.fillStyle = PALETTE.purple
  ctx.beginPath()
  ctx.moveTo(W - 2, y + COVER_H - 46)
  ctx.lineTo(W - 2, y + COVER_H)
  ctx.lineTo(W - 56, y + COVER_H)
  ctx.closePath()
  ctx.fill()
}

/**
 * Desenha o cartão inteiro no canvas (chamada uma vez ao criar e outra quando a capa carrega).
 * @param {CanvasRenderingContext2D} ctx contexto já escalado para a grade de 285 × 540 unidades
 * @param {object} item recorte (ITEMS de data/level.js)
 * @param {HTMLImageElement|null} img capa carregada (ou null)
 */
function drawCard(ctx, item, img) {
  ctx.clearRect(0, 0, W, H)
  // cartão branco com borda lilás (fora dele fica transparente: o alphaTest recorta)
  roundRectPath(ctx, 2, 2, W - 4, H - 4, 15)
  ctx.fillStyle = '#ffffff'
  ctx.fill()
  ctx.lineWidth = 2
  ctx.strokeStyle = PALETTE.lilac
  ctx.stroke()

  // título
  ctx.fillStyle = PALETTE.ink
  ctx.textAlign = 'left'
  ctx.textBaseline = 'top'
  ctx.font = '800 22px system-ui, "Segoe UI", sans-serif'
  const titleLines = clampLines(ctx, wrapText(ctx, item.short || item.title, W - 2 * PAD), MAX_TITLE_LINES, W - 2 * PAD)
  titleLines.forEach((l, i) => ctx.fillText(l, PAD, 18 + i * 26))
  const coverY = 18 + titleLines.length * 26 + 8

  // capa (ou emblema nas Formações sem imagem)
  if (item.cover) drawCover(ctx, coverY, img, item.id)
  else drawEmblem(ctx, coverY, item)

  // pílulas: a 1ª (com contorno) é a data; as demais são etiquetas da busca
  const pills = [item.date, ...displayTags(item.tags)].filter(Boolean)
  ctx.font = '700 13px system-ui, sans-serif'
  ctx.textBaseline = 'middle'
  let x = PAD
  let row = 0
  let y = coverY + COVER_H + 25
  for (let i = 0; i < pills.length; i++) {
    const w = ctx.measureText(pills[i]).width + 20
    if (x + w > W - PAD) {
      if (row + 1 >= MAX_PILL_ROWS) break // sem espaço: as etiquetas que sobram ficam só na busca
      row++
      x = PAD
      y += 31
    }
    roundRectPath(ctx, x, y - 12, w, 24, 8)
    if (i === 0) {
      ctx.fillStyle = '#ffffff'
      ctx.fill()
      ctx.lineWidth = 1.5
      ctx.strokeStyle = PALETTE.purple
      ctx.stroke()
    } else {
      ctx.fillStyle = '#efe8ff'
      ctx.fill()
    }
    ctx.fillStyle = PALETTE.purple
    ctx.textAlign = 'left'
    ctx.fillText(pills[i], x + 10, y + 0.5)
    x += w + 7
  }

  // resumo (até 4 linhas)
  ctx.fillStyle = PALETTE.ink
  ctx.font = '500 14px system-ui, sans-serif'
  ctx.textBaseline = 'top'
  const textLines = clampLines(ctx, wrapText(ctx, stripMarkup(item.body ?? ''), W - 2 * PAD), MAX_TEXT_LINES, W - 2 * PAD)
  textLines.forEach((l, i) => ctx.fillText(l, PAD, y + 22 + i * 18.5))

  // botão contornado no rodapé
  roundRectPath(ctx, W - PAD - 212, H - 58, 212, 38, 19)
  ctx.lineWidth = 1.5
  ctx.strokeStyle = PALETTE.purple
  ctx.stroke()
  ctx.fillStyle = PALETTE.purple
  ctx.font = '700 15px system-ui, sans-serif'
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.fillText('Atropele para saber mais', W - PAD - 106, H - 38.5)
}

/**
 * Cria a textura do cartão de uma experiência ou formação.
 * O cartão é desenhado na hora; se tem capa, ela é baixada e o cartão é redesenhado ao chegar.
 * Quem recebe a textura deve chamar texture.dispose() quando não precisar mais (libera a memória da GPU).
 * @param {object} item recorte (ITEMS de data/level.js)
 * @returns {import('three').CanvasTexture}
 */
export function makeCardTexture(item) {
  const c = document.createElement('canvas')
  c.width = Math.round(W * RESOLUTION)
  c.height = Math.round(H * RESOLUTION)
  const ctx = c.getContext('2d')
  ctx.scale(RESOLUTION, RESOLUTION)
  const tex = toTexture(c)

  const draw = (img) => {
    drawCard(ctx, item, img)
    tex.needsUpdate = true
  }
  draw(null)

  const url = coverUrl(item.cover)
  if (url) {
    const img = new Image()
    img.onload = () => draw(img)
    img.onerror = () => console.warn(`[portfolio] não foi possível carregar a capa ${item.cover}`)
    img.src = url
  }
  return tex
}
