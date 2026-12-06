/* ==========================================================================
   SITES QUE NÃO PODEM APARECER DENTRO DO JOGO (regras do visualizador de links)

   Papel deste arquivo: dizer, só pelo endereço, se um link deve abrir num quadro (iframe) dentro
   do visualizador em tela cheia ou, no lugar disso, em NOVA GUIA (com um cartão "Abrir em nova guia" / "Copiar" se o navegador bloquear a guia).
   Muitos sites proíbem ser exibidos dentro de outras páginas (cabeçalhos X-Frame-Options / CSP
   frame-ancestors) e o navegador mostra "A conexão com www.linkedin.com foi recusada".

   ⚠ Links CURTOS entram na lista pelo domínio do link curto, não pelo do destino: o navegador só
   descobre para onde ele leva depois de carregar o quadro, e aí já é tarde. Por isso `lnkd.in`
   (links curtos do LinkedIn, no formato https://lnkd.in/p/xxxx) tem que estar aqui junto de
   `linkedin.com`. Se um dia usar outro encurtador (bit.ly, t.co…) para um destino bloqueado,
   acrescente o domínio dele também.

   Sem DOM e sem estado: roda no Node e é testado em tests/dados.test.mjs (todo link do LinkedIn,
   completo ou curto, precisa abrir em nova guia, nunca num quadro). Quem usa: src/ui/viewer.js.

   Onde mexer:
   - Site que aparece em branco/recusado no visualizador → acrescente o domínio em NO_IFRAME_HOSTS.
   - Nome mais amigável no cartão de um link curto → HOST_ALIASES.
   ========================================================================== */

/**
 * Sites que bloqueiam exibição em iframe. A comparação é por domínio: 'linkedin.com' também vale
 * para 'www.linkedin.com' e 'br.linkedin.com'.
 */
export const NO_IFRAME_HOSTS = [
  'linkedin.com',
  'lnkd.in', // links curtos do LinkedIn (https://lnkd.in/p/xxxx): levam a www.linkedin.com, que recusa o iframe
  'github.com',
  'wa.me',
  'whatsapp.com',
  'instagram.com',
  'facebook.com',
  'x.com',
  'twitter.com',
  'medium.com',
  'dribbble.com',
  'tiktok.com',
  'streamlit.app', // apps do Streamlit Community Cloud (ex.: agenteinteligente.streamlit.app) não carregam dentro do jogo
]

/**
 * Nome mostrado no título do cartão no lugar do domínio do link curto
 * (a pessoa vê "linkedin.com" em vez de "lnkd.in").
 */
export const HOST_ALIASES = { 'lnkd.in': 'linkedin.com' }

/**
 * true se `host` é igual a algum domínio da lista ou é subdomínio dele.
 * @param {string} host ex.: 'www.linkedin.com'
 * @param {string[]} list domínios
 * @returns {boolean}
 */
export const matchesHost = (host, list) => list.some((h) => host === h || host.endsWith(`.${h}`))

/**
 * true se o site proíbe ser exibido dentro de outra página (o link abre em nova guia; se ela for bloqueada, o visualizador mostra o cartão com o link).
 * @param {string} host ex.: 'lnkd.in' ou 'www.instagram.com'
 * @returns {boolean}
 */
export const blocksIframe = (host) => matchesHost(String(host).replace(/^www\./, '').toLowerCase(), NO_IFRAME_HOSTS)

/**
 * Nome do site para o título do cartão: o do destino, quando o link é curto (HOST_ALIASES); senão o próprio domínio.
 * @param {string} host ex.: 'lnkd.in'
 * @returns {string}
 */
export const displayHost = (host) => HOST_ALIASES[host] ?? host
