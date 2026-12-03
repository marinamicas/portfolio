# Links do Google Drive/Docs: o que já veio para o repositório e o que falta

Eram **25 links** de recortes apontando para o Google Drive/Docs (o dono do arquivo controla a permissão: se não estiver como **"Qualquer pessoa com o link"**, o visitante vê "Você precisa de permissão"). **21 já foram trazidos para o repositório** (pasta `public/docs/experiencias/`) e o botão do recorte passou a apontar para o arquivo do próprio site. **4 ainda estão no Google** e aguardam o arquivo (seção "Pendentes").

> O ambiente onde o código é feito não alcança o Google, então não foi possível testar daqui quais links estavam realmente restritos. Para conferir os pendentes, abra cada um numa **janela anônima** (Ctrl + Shift + N): "Você precisa de permissão" ou pedido de login = restrito.

## Como trazer um arquivo novo para o repositório

1. Envie o arquivo para a Claude, dizendo a que **linha** (coluna #) ou a que **recorte** ele pertence.
2. Ele é salvo em `public/docs/experiencias/` com o nome sugerido na tabela, e o botão do recorte passa a apontar para `./docs/experiencias/<arquivo>` (no `src/data/experiencias.js`). O arquivo abre dentro do jogo: PDF no leitor do navegador (no celular, "Abrir PDF"/"Baixar"); vídeo, áudio e imagem no player do visualizador em tela cheia.
3. O link público fica `https://marinamicas.github.io/portfolio/docs/experiencias/<arquivo>` (depois de publicar).
4. O `npm test` confere que cada arquivo ligado existe e avisa se algum botão ainda aponta para o Google.

Dicas de formato: planilha e apresentação do Google podem vir como **PDF** (ou .xlsx / .pptx); vídeos e áudios devem ser MP4 (H.264/AAC) e MP3. O GitHub aceita até 100 MB por arquivo; para vídeos grandes o YouTube "não listado" costuma ser melhor.

## Pendentes (ainda apontam para o Google)

| # | Rua | Recorte | Botão no site | Tipo | Link atual (Google) | O que enviar |
|---|---|---|---|---|---|---|
| 2 | Desenvolvimento | Meu site é acessível? | Arquivo em PowerPoint (apresentação) | Apresentação (Google Slides) | <https://docs.google.com/presentation/d/1R3DRKFAdZYcji6aKzl-4FgnXbLT-wZkW/edit?usp=sharing&ouid=103352006273573788131&rtpof=true&sd=true> | PDF ou .pptx da apresentação (a versão em PDF já está na linha 1) · nome sugerido `dev-meu-site-e-acessivel--arquivo-em-powerpoint-apresentacao.pptx` |
| 8 | UX/UI Design | Como estruturar uma equipe de UX/UI design? | Planilha automatizada para identificação de equipe UX/UI | Planilha (Google Sheets) | <https://docs.google.com/spreadsheets/d/1qwJEJ1FGSP7hV7C4xV0q-rEyzF54EYU5GysSGSfmdEg/edit?usp=sharing> | a planilha em .xlsx (ou PDF) · nome sugerido `ux-equipe-ux-ui-design--planilha-automatizada-para-identificacao-de-equipe-ux-ui.xlsx` |
| 13 | UX/UI Design | Design em meus currículos em três modelos | Arquivo em PDF (criativo) | PDF | <https://drive.google.com/file/d/18hvgp5HQelXaaUTjPsUFW4F0i9gwNa1S/view?usp=sharing> | PDF do currículo criativo · nome sugerido `ux-curriculos-em-tres-modelos--arquivo-em-pdf-criativo.pdf` |
| 24 | Diversos | Agente Nicole: IA das Naves do Conhecimento | Certificado da mentoria | PDF | <https://drive.google.com/file/d/1k4eSSch1LUaYGGR9J5z1KRHKVbRp-JRj/view?usp=sharing> | PDF do certificado da mentoria · nome sugerido `div-agente-nicole--certificado-da-mentoria.pdf` |

## Já no repositório

| # | Rua | Recorte | Botão no site | Tipo | Arquivo no repositório | Link público |
|---|---|---|---|---|---|---|
| 1 | Desenvolvimento | Meu site é acessível? | Arquivo em PDF (apresentação) | PDF | `public/docs/experiencias/dev-meu-site-e-acessivel--arquivo-em-pdf-apresentacao.pdf` | <https://marinamicas.github.io/portfolio/docs/experiencias/dev-meu-site-e-acessivel--arquivo-em-pdf-apresentacao.pdf> |
| 3 | UX/UI Design | Animações com Flash: pré-home | Arquivo em PDF (apresentação) | PDF | `public/docs/experiencias/ux-pre-home-flash--arquivo-em-pdf-apresentacao.pdf` | <https://marinamicas.github.io/portfolio/docs/experiencias/ux-pre-home-flash--arquivo-em-pdf-apresentacao.pdf> |
| 4 | UX/UI Design | Criação de Banner Interativo com Flash | Arquivo em PDF (apresentação) | PDF | `public/docs/experiencias/ux-banner-interativo-flash--arquivo-em-pdf-apresentacao.pdf` | <https://marinamicas.github.io/portfolio/docs/experiencias/ux-banner-interativo-flash--arquivo-em-pdf-apresentacao.pdf> |
| 5 | UX/UI Design | A criação dos Jogos | Arquivo em PDF (apresentação) | PDF | `public/docs/experiencias/ux-a-criacao-dos-jogos--arquivo-em-pdf-apresentacao.pdf` | <https://marinamicas.github.io/portfolio/docs/experiencias/ux-a-criacao-dos-jogos--arquivo-em-pdf-apresentacao.pdf> |
| 6 | UX/UI Design | Desenhos digitais e manuais | Arquivo em PDF (de todos os desenhos que fiz em visualização pequena) | PDF | `public/docs/experiencias/ux-desenhos-digitais-e-manuais--arquivo-em-pdf-de-todos-os-desenhos-que-fiz-em-visualizacao-pequena.pdf` | <https://marinamicas.github.io/portfolio/docs/experiencias/ux-desenhos-digitais-e-manuais--arquivo-em-pdf-de-todos-os-desenhos-que-fiz-em-visualizacao-pequena.pdf> |
| 7 | UX/UI Design | UX da nomenclatura de classes CSS | Arquivo em PDF (cartilha da nomenclatura adotada) | PDF | `public/docs/experiencias/ux-nomenclatura-css--arquivo-em-pdf-cartilha-da-nomenclatura-adotada.pdf` | <https://marinamicas.github.io/portfolio/docs/experiencias/ux-nomenclatura-css--arquivo-em-pdf-cartilha-da-nomenclatura-adotada.pdf> |
| 9 | UX/UI Design | Como estruturar uma equipe de UX/UI design? | Vídeo explicativo da planilha automatizada | Vídeo | `public/docs/experiencias/ux-equipe-ux-ui-design--video-explicativo-da-planilha-automatizada.mp4` | <https://marinamicas.github.io/portfolio/docs/experiencias/ux-equipe-ux-ui-design--video-explicativo-da-planilha-automatizada.mp4> |
| 10 | UX/UI Design | Eu em pixar num vídeo | Vídeo (Hedra) | Vídeo | `public/docs/experiencias/ux-eu-em-pixar-num-video--video-hedra.mp4` | <https://marinamicas.github.io/portfolio/docs/experiencias/ux-eu-em-pixar-num-video--video-hedra.mp4> |
| 11 | UX/UI Design | Design em meus currículos em três modelos | Arquivo em PDF (claro) | PDF | `public/docs/experiencias/ux-curriculos-em-tres-modelos--arquivo-em-pdf-claro.pdf` | <https://marinamicas.github.io/portfolio/docs/experiencias/ux-curriculos-em-tres-modelos--arquivo-em-pdf-claro.pdf> |
| 12 | UX/UI Design | Design em meus currículos em três modelos | Arquivo em PDF (escuro) | PDF | `public/docs/experiencias/ux-curriculos-em-tres-modelos--arquivo-em-pdf-escuro.pdf` | <https://marinamicas.github.io/portfolio/docs/experiencias/ux-curriculos-em-tres-modelos--arquivo-em-pdf-escuro.pdf> |
| 14 | Diversos | Carta de recomendação da ANP | Arquivo em JPG (carta de recomendação) | Imagem JPG | `public/docs/experiencias/div-carta-de-recomendacao-anp--arquivo-em-jpg-carta-de-recomendacao.jpg` | <https://marinamicas.github.io/portfolio/docs/experiencias/div-carta-de-recomendacao-anp--arquivo-em-jpg-carta-de-recomendacao.jpg> |
| 15 | Diversos | Jogo das Diagonais | Arquivo em PDF (apresentação) | PDF | `public/docs/experiencias/div-jogo-das-diagonais--arquivo-em-pdf-apresentacao.pdf` | <https://marinamicas.github.io/portfolio/docs/experiencias/div-jogo-das-diagonais--arquivo-em-pdf-apresentacao.pdf> |
| 16 | Diversos | Ícones Inteligentes | Arquivo em PDF (apresentação) | PDF | `public/docs/experiencias/div-icones-inteligentes--arquivo-em-pdf-apresentacao.pdf` | <https://marinamicas.github.io/portfolio/docs/experiencias/div-icones-inteligentes--arquivo-em-pdf-apresentacao.pdf> |
| 17 | Diversos | Letras para musicar | Arquivo em PDF (de todas as letras que criei) | PDF | `public/docs/experiencias/div-letras-para-musicar--arquivo-em-pdf-de-todas-as-letras-que-criei.pdf` | <https://marinamicas.github.io/portfolio/docs/experiencias/div-letras-para-musicar--arquivo-em-pdf-de-todas-as-letras-que-criei.pdf> |
| 18 | Diversos | Letras para musicar | Ouvir na versão pop rock (Udio) | Áudio (música gerada) | `public/docs/experiencias/div-letras-para-musicar--ouvir-na-versao-pop-rock-udio.mp3` | <https://marinamicas.github.io/portfolio/docs/experiencias/div-letras-para-musicar--ouvir-na-versao-pop-rock-udio.mp3> |
| 19 | Diversos | Letras para musicar | Ouvir na versão metal (Udio) | Áudio (música gerada) | `public/docs/experiencias/div-letras-para-musicar--ouvir-na-versao-metal-udio.mp3` | <https://marinamicas.github.io/portfolio/docs/experiencias/div-letras-para-musicar--ouvir-na-versao-metal-udio.mp3> |
| 20 | Diversos | Letras para musicar | Ouvir na versão reggae (Udio) | Áudio (música gerada) | `public/docs/experiencias/div-letras-para-musicar--ouvir-na-versao-reggae-udio.mp3` | <https://marinamicas.github.io/portfolio/docs/experiencias/div-letras-para-musicar--ouvir-na-versao-reggae-udio.mp3> |
| 21 | Diversos | Oficina de Engenharia de Prompt de IA na prática | Arquivo em PDF (apresentação) | PDF | `public/docs/experiencias/div-oficina-engenharia-de-prompt--arquivo-em-pdf-apresentacao.pdf` | <https://marinamicas.github.io/portfolio/docs/experiencias/div-oficina-engenharia-de-prompt--arquivo-em-pdf-apresentacao.pdf> |
| 22 | Diversos | Design Generativo com IA | Arquivo em PDF | PDF | `public/docs/experiencias/div-design-generativo--arquivo-em-pdf.pdf` | <https://marinamicas.github.io/portfolio/docs/experiencias/div-design-generativo--arquivo-em-pdf.pdf> |
| 23 | Diversos | Design Generativo com IA | Vídeo da palestra | Vídeo | `public/docs/experiencias/div-design-generativo--video-da-palestra.mp4` | <https://marinamicas.github.io/portfolio/docs/experiencias/div-design-generativo--video-da-palestra.mp4> |
| 25 | Diversos | Programa IA para Elas | Conteúdo ministrado | PDF | `public/docs/experiencias/div-ia-para-elas--conteudo-ministrado.pdf` | <https://marinamicas.github.io/portfolio/docs/experiencias/div-ia-para-elas--conteudo-ministrado.pdf> |

## Links do Google que estão DENTRO de arquivos PDF

Estes links não estão no código do site, e sim dentro do conteúdo de PDFs publicados. Eles continuam apontando para o Google e, se o arquivo de destino estiver restrito, o visitante verá o pedido de permissão ao clicar no PDF. Para trocá-los é preciso reescrever os endereços dentro do PDF (a Claude consegue fazer isso, desde que você peça) ou reexportar o PDF com os links novos. Nada disso foi alterado: os PDFs foram mantidos exatamente como foram enviados.

- **`curriculo-marina-micas.pdf`** (botão "Ver currículo" do jogo): 25 links do Google. São exatamente os 25 arquivos da lista original (os 21 que já vieram para o site e os 4 pendentes). Os 21 poderiam ser reescritos para os endereços novos; isso altera o PDF, então só será feito se você pedir.
- **`div-design-generativo--arquivo-em-pdf.pdf`**: 5 links do Google, todos de arquivos que **já estão no site** (linhas 10, 17, 18, 19 e 20 da tabela), então só precisariam apontar para o endereço novo.
- **`div-ia-para-elas--conteudo-ministrado.pdf`**: 3 link(s) do Google; **3 apontam para arquivos que não estão na tabela**:
  - página 3: <https://docs.google.com/document/d/1ZPZRVjoljuUDfBpnqD3kUaHgrWwXynHqBDclv0WmiWw/edit?usp=sharing>
  - página 11: <https://drive.google.com/drive/folders/1Ma4oCAo0xRJfop3Exk8sCy4i1MWfHePN?usp=sharing>
  - página 13: <https://docs.google.com/document/d/1hvnkSvZ4_fAdWmqUJ0_DC9eZGmYTyaBRQkLHk1ihQOk/edit?usp=sharing>
- **`div-oficina-engenharia-de-prompt--arquivo-em-pdf-apresentacao.pdf`**: 11 link(s) do Google; **11 apontam para arquivos que não estão na tabela**:
  - página 8: <https://drive.google.com/file/d/1_UdUb3Ir4A9MVJw8Sj_NzFW04V7eRn7T/view?usp=sharing>
  - página 9: <https://drive.google.com/file/d/1-1IXwAsW0yiiCowF8-IFTMzKSTWoQnCG/view?usp=sharing>
  - página 9: <https://drive.google.com/file/d/1qhHG3oFlyK5EvK96HvnjArCuEoiLb5Pj/view?usp=sharing>
  - página 9: <https://drive.google.com/file/d/17iWs1XwMiR-qxrtvdetauOW2cIZaxtoo/view?usp=sharing>
  - página 10: <https://drive.google.com/file/d/1WxjVd5nd7TbjOZjhxL6UbG7LIWYkGi5Z/view?usp=sharing>
  - página 11: <https://drive.google.com/file/d/1k7N3ENISGNTLLBMk-wthIchd3eKdAWRi/view?usp=sharing>
  - página 12: <https://drive.google.com/file/d/1jkDHYVl61tpET0xjul1rGMXwY4zL5Xpg/view?usp=sharing>
  - página 13: <https://drive.google.com/file/d/1jHh_duZwIaakPsnebfUOBHXiYKa-xQHa/view?usp=sharing>
  - página 14: <https://drive.google.com/file/d/10ylUur_Tonjxl_lxVbeK5WoB7fz_7m0T/view?usp=sharing>
  - página 15: <https://drive.google.com/file/d/1OfKGCBSzaPc7Hs9qToD22uEp-CBvvLRQ/view?usp=sharing>
  - página 17: <https://docs.google.com/file/d/1IvXFtO0X9oNg7H_opY0kmxezGv6N7rXq/preview>
- **`ux-nomenclatura-css--arquivo-em-pdf-cartilha-da-nomenclatura-adotada.pdf`**: 9 link(s) do Google; **9 apontam para arquivos que não estão na tabela**:
  - página 3: <https://docs.google.com/presentation/u/0/d/1Lm2c0ObGVyyGpxEbLDV_MlrXNTj4WGJ36dNfuw7XP8g/edit>
  - página 15: <https://docs.google.com/presentation/d/1DDuoTtnrk7xnDILBorCkECgRXsBqDJIRcr_26vOm7Tw/edit?usp=sharing>
  - página 56: <https://drive.google.com/file/d/1ihkpWLFI7jagS-IHBpEYfM60cYpAmQ9Q/view?usp=sharing>
  - página 57: <https://drive.google.com/file/d/1uOU3ASaHhTSBUnRKJULwb28qzzYbOawP/view?usp=sharing>
  - página 58: <https://drive.google.com/file/d/17DGP84R1iXqqK72M5LM9WsoCySel6KhU/view?usp=sharing>
  - página 67: <https://docs.google.com/presentation/d/1jeDv0iAJrQ9jocTBRTm_CugquknrQU6OuLsgkAkTyHo/edit?usp=sharing>
  - página 67: <https://docs.google.com/presentation/d/1HQaJF4rylt37V6Y0jATz3hIwwk7E7CPiWvydMIGaHQw/edit?usp=sharing>
  - página 67: <https://docs.google.com/presentation/d/1Lm2c0ObGVyyGpxEbLDV_MlrXNTj4WGJ36dNfuw7XP8g/edit?usp=sharing>
  - página 67: <https://docs.google.com/presentation/d/1jPKUqvjpl2zYBn8_mdsHRsQ-2xn-xxyYoCbYB8Og9xU/edit?usp=sharing>

## Outros links que podem pedir login ou permissão (não são arquivos para enviar)

Estes não dependem de PDF: são páginas de outras plataformas. Vale conferir na janela anônima se abrem sem login:

- **LinkedIn (links curtos lnkd.in)** — 15 link(s): dev-portfolio-gamificado, div-seminario-inova-ia-2025, div-seminario-ia-gestao-publica, div-claude-impact-lab-rio, div-comunicacao-360, div-rio2c, div-web-summit-rio-2026, div-sbpc-78-reuniao-anual, div-rio-innovation-week, div-festival-ciencia-viva-zona-oeste, div-health-tech-summit-rio, div-fisweek-2026, div-ia-para-elas
- **Figma (protótipos)** — 4 link(s): ux-triplo-brilho, ux-meu-design-system, ux-meu-portfolio
- **Notion** — 1 link(s): ux-bootcampinho-entre-aspas
- **Instagram** — 11 link(s): div-hackathon-ia-coppe-ufrj, div-seminario-inova-ia-2025, div-seminario-ia-fronteira-educacao, div-comunicacao-360, div-web-summit-rio-2026, div-sbpc-78-reuniao-anual, div-rio-innovation-week, div-festival-ciencia-viva-zona-oeste, div-health-tech-summit-rio, div-ia-para-elas

- Protótipos do **Figma** precisam estar com o compartilhamento "Qualquer pessoa com o link pode ver".
- **Notion:** a página precisa estar em "Compartilhar → Publicar na web".
- **LinkedIn (`lnkd.in` e `linkedin.com`) e Instagram:** dentro do jogo abrem como cartão com "Copiar link" (esses sites recusam ser exibidos em quadro). Fora do jogo, costumam mostrar uma tela de login para quem não tem conta; isso é do próprio serviço e não tem como mudar daqui. Se algum post for importante, o ideal é guardar uma captura ou PDF dele aqui no repositório.
