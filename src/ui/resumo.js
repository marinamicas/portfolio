import { GROUPS, ITEMS, LIST_SECTIONS } from '../data/level.js'
import { state } from '../core/state.js'
import { escapeHTML } from '../utils/helpers.js'
import { buildSummary, plural, summaryFileName, summaryToText } from '../utils/resumo.js'
import { toast } from './effects.js'
import { ui } from './modal.js'

/* ==========================================================================
   JANELA "RESUMO DO INVENTÁRIO" (botão "Emitir resumo")

   Papel deste arquivo: toda vez que a pessoa clica em "Emitir resumo" (na janela do Inventário
   e na janela "Você zerou!"), o jogo GERA o resumo na hora, com o que ela conquistou até aquele
   momento, e mostra numa janela com quatro saídas:
   - Copiar resumo        → copia o texto simples para a área de transferência;
   - Baixar (.txt)        → baixa o mesmo texto como arquivo;
   - Imprimir / salvar PDF → imprime só a janela do resumo (a impressora do navegador também salva em PDF);
   - ← Inventário         → volta para a lista de recortes.
   Os números e os textos vêm de src/utils/resumo.js (buildSummary / summaryToText); aqui só entra
   o desenho da janela e os botões.

   Dependências: level.js (ITEMS, GROUPS, LIST_SECTIONS), state.js (collected, links), helpers.js (escapeHTML),
   utils/resumo.js, effects.js (toast), modal.js (ui).
   Usado por: screens.js (botão "Emitir resumo" → showSummary).
   Aparência: bloco "Resumo do inventário" em src/styles/main.css (inclui o @media print).

   Onde mexer:
   - Textos e botões da janela → summaryHTML() abaixo.
   - Listas do resumo: Experiências (as 3 ruas juntas, do mais recente ao mais antigo) e Formações → LIST_SECTIONS em level.js.
   - O que o resumo diz (frases, etiquetas, ordem) → src/utils/resumo.js.
   - Visual da impressão → bloco @media print do main.css (classe printing-summary no <html>).
   ========================================================================== */

/** O resumo mostrado agora: copiar, baixar e imprimir usam exatamente o que está na tela. */
let current = null

/**
 * HTML da janela a partir do resumo montado.
 * @param {ReturnType<typeof buildSummary>} s
 * @returns {string}
 */
function summaryHTML(s) {
  // Números em destaque (só quando há o que mostrar)
  const stats = s.empty
    ? ''
    : `<dl class="summary-stats">
         <div><dt>Recortes</dt><dd>${s.got}/${s.total}</dd></div>
         ${s.visited.total ? `<div><dt>"Saiba Mais" visitados</dt><dd>${s.visited.done}/${s.visited.total}</dd></div>` : ''}
         ${s.period ? `<div><dt>Período</dt><dd>${s.period.from === s.period.to ? s.period.from : `${s.period.from}–${s.period.to}`}</dd></div>` : ''}
       </dl>`

  // Assuntos mais frequentes: cada um abre a busca por tags já com a etiqueta marcada
  const tags = s.topTags.length
    ? `<h3>Assuntos mais frequentes</h3>
       <div class="chips">${s.topTags
         .map((t) => `<button class="chip" data-summary="tag" data-tag="${escapeHTML(t.name)}">${escapeHTML(t.name)}${t.count > 1 ? ` <small>×${t.count}</small>` : ''}</button>`)
         .join('')}</div>`
    : ''

  // Uma seção por lista (Apresentação, Experiências, Formações): os conquistados com resumo e atalho para o "Saiba Mais"; dos que faltam, só a quantidade
  const sections = s.sections
    .map((sec) => {
      const list = sec.items
        .map((it) => {
          const meta = [it.date, it.street, it.institution].filter(Boolean).map(escapeHTML).join(' · ')
          const more = it.hasPage ? `<a class="summary-more" href="#/saiba-mais/${encodeURIComponent(it.id)}" data-detail="${escapeHTML(it.id)}" data-url="${escapeHTML(it.url)}">Saiba Mais</a>${it.visited ? ' <span class="summary-seen">✓ visitado</span>' : ''}` : ''
          return `<li>
            <strong>✂ ${escapeHTML(it.short)}</strong>${meta ? `<small>${meta}</small>` : ''}
            ${it.summary ? `<p>${escapeHTML(it.summary)}</p>` : ''}
            ${more}
          </li>`
        })
        .join('')
      const missing = sec.missing
        ? `<p class="summary-missing">${sec.got ? `Mais ${sec.missing} ${plural(sec.missing, 'recorte', 'recortes')} para descobrir em ${escapeHTML(sec.label)}.` : `Nenhum recorte conquistado ainda (${sec.missing} para descobrir).`}</p>`
        : ''
      // lista que junta várias ruas (Experiências): mostra quantas foram conquistadas em cada rua (só números)
      const streets = sec.streets.length ? `<p class="summary-streets">Por rua: ${sec.streets.map((r) => `${escapeHTML(r.label)} ${r.got}/${r.total}`).join(' · ')}</p>` : ''
      return `<section class="summary-group">
        <h3>${escapeHTML(sec.label)} <small>${sec.got}/${sec.total}</small></h3>
        ${streets}${list ? `<ul class="summary-list">${list}</ul>` : ''}${missing}
      </section>`
    })
    .join('')

  return `<p class="tag">Resumo do inventário</p>
    <h2>Seu resumo</h2>
    <p class="summary-meta">Emitido em ${escapeHTML(s.generatedLabel)}</p>
    <div class="summary-progress" role="img" aria-label="${s.percent}% da trajetória conquistada">
      <div class="bar"><div style="width:${s.percent}%"></div></div><strong>${s.percent}%</strong>
    </div>
    <p class="summary-lead">${escapeHTML(s.headline)}</p>
    ${stats}
    <div class="actions summary-actions">
      <button class="btn" data-summary="copy">Copiar resumo</button>
      <button class="btn" data-summary="download">Baixar (.txt)</button>
      <button class="btn" data-summary="print">Imprimir / salvar PDF</button>
      <button class="btn ghost" data-action="inventory">← Inventário</button>
    </div>
    ${tags}
    ${sections}`
}

/**
 * Gera o resumo AGORA (com o inventário atual) e abre a janela.
 * Cada clique em "Emitir resumo" monta um resumo novo, com data e hora da emissão.
 * @returns {ReturnType<typeof buildSummary>} o resumo emitido (útil para os testes no navegador)
 */
export function showSummary() {
  current = buildSummary({
    items: ITEMS,
    groups: GROUPS,
    sections: LIST_SECTIONS,
    collected: state.collected,
    visited: state.links,
    siteUrl: location.origin + location.pathname,
  })
  ui.open(summaryHTML(current), { className: 'summary-card', onClose: endPrint })
  return current
}

/* ---------------- Copiar ---------------- */

/**
 * Copia o texto para a área de transferência. Tenta a API moderna; se o navegador bloquear
 * (página sem HTTPS, permissão negada…), usa o método antigo com um <textarea> escondido.
 * @param {string} text
 * @returns {Promise<boolean>} true se copiou
 */
async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    // segue para o método antigo
  }
  const area = document.createElement('textarea')
  area.value = text
  area.setAttribute('readonly', '')
  area.style.cssText = 'position:fixed;top:0;left:-9999px;opacity:0'
  document.body.appendChild(area)
  area.select()
  let ok = false
  try {
    ok = document.execCommand('copy')
  } catch {
    ok = false
  }
  area.remove()
  return ok
}

/* ---------------- Baixar ---------------- */

/** Baixa o resumo como arquivo .txt (UTF-8 com BOM, para o Bloco de Notas abrir os acentos certos). */
function downloadText(summary) {
  const blob = new Blob(['﻿', summaryToText(summary)], { type: 'text/plain;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = summaryFileName(summary)
  a.setAttribute('data-viewer-skip', '') // o visualizador de links não deve interceptar este clique
  document.body.appendChild(a)
  a.click()
  a.remove()
  setTimeout(() => URL.revokeObjectURL(url), 10000) // dá tempo de o navegador começar o download
}

/* ---------------- Imprimir ---------------- */

/** Tira a marca de "imprimindo o resumo" do <html> (o CSS volta a mostrar o jogo). */
function endPrint() {
  document.documentElement.classList.remove('printing-summary')
}

/**
 * Imprime só a janela do resumo. A classe printing-summary no <html> faz o @media print esconder o jogo
 * e soltar o cartão da janela (sem rolagem interna) para ocupar as páginas.
 * No diálogo de impressão, escolher "Salvar como PDF" gera o arquivo.
 */
function printSummary() {
  document.documentElement.classList.add('printing-summary')
  addEventListener('afterprint', endPrint, { once: true })
  try {
    window.print()
  } catch {
    endPrint()
  }
}

/* ---------------- Botões da janela (delegação: o conteúdo é recriado a cada abertura) ---------------- */
ui.content.addEventListener('click', async (e) => {
  const el = e.target.closest('[data-summary]')
  if (!el || !current) return
  switch (el.dataset.summary) {
    case 'copy':
      toast((await copyText(summaryToText(current))) ? 'Resumo copiado!' : 'Não consegui copiar. Use "Baixar (.txt)".')
      break
    case 'download':
      downloadText(current)
      toast('Resumo baixado.')
      break
    case 'print':
      printSummary()
      break
    case 'tag': // assunto frequente → abre a busca por tags com a etiqueta marcada (search.js)
      document.dispatchEvent(new CustomEvent('portfolio:search-tag', { detail: { tag: el.dataset.tag } }))
      break
  }
})
