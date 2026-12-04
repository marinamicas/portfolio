import { toast } from './ui/effects.js'

/* ==========================================================================
   PWA — instalar no celular e funcionar off-line

   Papel deste arquivo: registrar o service worker (public/sw.js NÃO existe na pasta: ele é
   GERADO no build pelo plugin "pwa-service-worker" do vite.config.js, já com a lista de todos
   os arquivos do jogo para guardar no aparelho).

   - Só registra na versão publicada (npm run build / GitHub Pages), nunca em `npm run dev`.
   - Caminho relativo ('./sw.js'): funciona em marinamicas.github.io/portfolio/ e em qualquer endereço.
   - Quando sai uma versão nova do site, o service worker novo assume na próxima visita
     e um aviso discreto avisa que o jogo foi atualizado.

   O que o service worker faz (detalhes em src/pwa/sw-template.js):
   - guarda no aparelho, já na primeira visita, tudo o que o jogo precisa (HTML, CSS, JS,
     capas, recortes, ícones, música de fundo, manifesto);
   - PDFs, vídeos e áudios da pasta docs/ ficam guardados só depois de abertos uma vez online.

   Quem usa: main.js. Manifesto: public/manifest.webmanifest. Ícones: public/icons/.
   ========================================================================== */

export function registerServiceWorker() {
  if (!import.meta.env.PROD || !('serviceWorker' in navigator)) return
  addEventListener('load', () => {
    const hadController = !!navigator.serviceWorker.controller
    navigator.serviceWorker
      .register('./sw.js', { scope: './' })
      .then((reg) => {
        reg.addEventListener('updatefound', () => {
          const sw = reg.installing
          sw?.addEventListener('statechange', () => {
            // Já havia uma versão guardada e a nova terminou de instalar: avisa (vale a partir da próxima visita)
            if (sw.state === 'installed' && hadController) toast('Há uma versão nova do portfólio. Ela entra na próxima vez que você abrir.', 4)
          })
        })
      })
      .catch(() => {
        // sem service worker (navegador antigo, modo privado…): o site funciona normalmente, só não fica off-line
      })
  })
}
