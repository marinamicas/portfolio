# Links do Google Drive/Docs para trazer para o repositório

Estes são **todos os links dos recortes que apontam para o Google Drive ou o Google Docs** (25 links). São os únicos do site em que o dono do arquivo controla a permissão: se o compartilhamento não estiver como **"Qualquer pessoa com o link"**, o visitante vê "Você precisa de permissão" em vez do conteúdo.

> **Importante:** não foi possível testar daqui se cada link está aberto ou restrito (o ambiente onde o código é feito não alcança o Google). Por isso a lista abaixo traz **todos** os candidatos. Para descobrir quais pedem permissão: abra cada link numa **janela anônima** (Ctrl + Shift + N) — se aparecer "Você precisa de permissão" ou pedir login, ele está restrito.

## Como substituir por links públicos

1. Envie os arquivos para a Claude (aqui na conversa), dizendo o **número** da linha da tabela de cada um (coluna #).
2. Eles serão salvos em `public/docs/experiencias/` com o nome sugerido na tabela e o botão do recorte passará a apontar para `./docs/experiencias/<arquivo>` (arquivo do próprio site, que abre no visualizador em tela cheia do jogo).
3. O link público final de cada arquivo fica `https://marinamicas.github.io/portfolio/docs/experiencias/<arquivo>` (depois de publicar).
4. O `npm test` confere se cada arquivo ligado existe.

Observações sobre tipos de arquivo:
- **PDF, JPG:** vão direto.
- **Planilha e apresentação do Google:** envie como PDF (ou .xlsx / .pptx se quiser manter a edição).
- **Vídeos e áudios:** arquivos grandes deixam o site pesado (o GitHub limita 100 MB por arquivo). Para vídeo, o melhor costuma ser o YouTube como "não listado"; para áudio, MP3 curto serve.

## Tabela

| # | Rua | Recorte | Botão no site | Tipo | Link atual | Nome sugerido do arquivo novo |
|---|---|---|---|---|---|---|
| 1 | Desenvolvimento | Meu site é acessível? | Arquivo em PDF (apresentação) | PDF | <https://drive.google.com/file/d/1gAnYNT5vzx3L25k42xB589ob8MACZjSM/view?usp=sharing> | `dev-meu-site-e-acessivel--arquivo-em-pdf-apresentacao.pdf` |
| 2 | Desenvolvimento | Meu site é acessível? | Arquivo em PowerPoint (apresentação) | Apresentação (Google Slides) | <https://docs.google.com/presentation/d/1R3DRKFAdZYcji6aKzl-4FgnXbLT-wZkW/edit?usp=sharing&ouid=103352006273573788131&rtpof=true&sd=true> | `dev-meu-site-e-acessivel--arquivo-em-powerpoint-apresentacao.pptx` |
| 3 | UX/UI Design | Animações com Flash: pré-home | Arquivo em PDF (apresentação) | PDF | <https://drive.google.com/file/d/1mE3UXXRT8cpY4Vyqoc690xTmdgxjJE8f/view?usp=sharing> | `ux-pre-home-flash--arquivo-em-pdf-apresentacao.pdf` |
| 4 | UX/UI Design | Criação de Banner Interativo com Flash | Arquivo em PDF (apresentação) | PDF | <https://drive.google.com/file/d/1vrrRkkjwH-P73Bx5YUee4RMPFSGRyLuC/view?usp=sharing> | `ux-banner-interativo-flash--arquivo-em-pdf-apresentacao.pdf` |
| 5 | UX/UI Design | A criação dos Jogos | Arquivo em PDF (apresentação) | PDF | <https://drive.google.com/file/d/1OaAftxfjAbiOaOoWUP-SZ8_AAdyxFyRH/view?usp=sharing> | `ux-a-criacao-dos-jogos--arquivo-em-pdf-apresentacao.pdf` |
| 6 | UX/UI Design | Desenhos digitais e manuais | Arquivo em PDF (de todos os desenhos que fiz em visualização pequena) | PDF | <https://drive.google.com/file/d/1kPMHjaRWflyPdz3TCYkRkRZa6PKi7B61/view?usp=drive_link> | `ux-desenhos-digitais-e-manuais--arquivo-em-pdf-de-todos-os-desenhos-que-fiz-em-visualizacao-pequena.pdf` |
| 7 | UX/UI Design | UX da nomenclatura de classes CSS | Arquivo em PDF (cartilha da nomenclatura adotada) | PDF | <https://drive.google.com/file/d/1wGoxvvvydkyQOFtNLBYyp_68rvwyfEUm/view?usp=sharing> | `ux-nomenclatura-css--arquivo-em-pdf-cartilha-da-nomenclatura-adotada.pdf` |
| 8 | UX/UI Design | Como estruturar uma equipe de UX/UI design? | Planilha automatizada para identificação de equipe UX/UI | Planilha (Google Sheets) | <https://docs.google.com/spreadsheets/d/1qwJEJ1FGSP7hV7C4xV0q-rEyzF54EYU5GysSGSfmdEg/edit?usp=sharing> | `ux-equipe-ux-ui-design--planilha-automatizada-para-identificacao-de-equipe-ux-ui.xlsx` |
| 9 | UX/UI Design | Como estruturar uma equipe de UX/UI design? | Vídeo explicativo da planilha automatizada | Vídeo | <https://drive.google.com/file/d/1hxOTpBziuh6ZY0wdmGvlpqQHW_7-Xje0/view?usp=sharing> | `ux-equipe-ux-ui-design--video-explicativo-da-planilha-automatizada.mp4` |
| 10 | UX/UI Design | Eu em pixar num vídeo | Vídeo (Hedra) | Vídeo | <https://drive.google.com/file/d/1z0qLR-mtyR7c5YUynqNWbGKduS-ZV7qE/view?usp=sharing> | `ux-eu-em-pixar-num-video--video-hedra.mp4` |
| 11 | UX/UI Design | Design em meus currículos em três modelos | Arquivo em PDF (claro) | PDF | <https://drive.google.com/file/d/1kpZusxi-eTXUPzv_0WS8JTRnYV5kYWCU/view?usp=sharing> | `ux-curriculos-em-tres-modelos--arquivo-em-pdf-claro.pdf` |
| 12 | UX/UI Design | Design em meus currículos em três modelos | Arquivo em PDF (escuro) | PDF | <https://drive.google.com/file/d/1EsaiC6Eh2zveOEw1qW0WFB5l0VdGs6JB/view?usp=sharing> | `ux-curriculos-em-tres-modelos--arquivo-em-pdf-escuro.pdf` |
| 13 | UX/UI Design | Design em meus currículos em três modelos | Arquivo em PDF (criativo) | PDF | <https://drive.google.com/file/d/18hvgp5HQelXaaUTjPsUFW4F0i9gwNa1S/view?usp=sharing> | `ux-curriculos-em-tres-modelos--arquivo-em-pdf-criativo.pdf` |
| 14 | Diversos | Carta de recomendação da ANP | Arquivo em JPG (carta de recomendação) | Imagem JPG | <https://drive.google.com/file/d/1-7iV-7GsGajwAFxmtrE-Fg5OBJBHYXBX/view?usp=sharing> | `div-carta-de-recomendacao-anp--arquivo-em-jpg-carta-de-recomendacao.jpg` |
| 15 | Diversos | Jogo das Diagonais | Arquivo em PDF (apresentação) | PDF | <https://drive.google.com/file/d/1_robtwOkEHkcKMhpWmP9mFkvvOfY53Rc/view?usp=sharing> | `div-jogo-das-diagonais--arquivo-em-pdf-apresentacao.pdf` |
| 16 | Diversos | Ícones Inteligentes | Arquivo em PDF (apresentação) | PDF | <https://drive.google.com/file/d/1t7XwMxXmzukavtYoxQw9dKkRD1ZB6WU1/view?usp=sharing> | `div-icones-inteligentes--arquivo-em-pdf-apresentacao.pdf` |
| 17 | Diversos | Letras para musicar | Arquivo em PDF (de todas as letras que criei) | PDF | <https://drive.google.com/file/d/1UmybWwD7Shz5EZRtDhDRFH59KTiFg2m5/view?usp=sharing> | `div-letras-para-musicar--arquivo-em-pdf-de-todas-as-letras-que-criei.pdf` |
| 18 | Diversos | Letras para musicar | Ouvir na versão pop rock (Udio) | Áudio (música gerada) | <https://drive.google.com/file/d/1V-uefMPDPXUcAM36RyFVJkM_HaCspnVy/view?usp=sharing> | `div-letras-para-musicar--ouvir-na-versao-pop-rock-udio.mp3` |
| 19 | Diversos | Letras para musicar | Ouvir na versão metal (Udio) | Áudio (música gerada) | <https://drive.google.com/file/d/19Rw8UZ2D7COzzovL_oulu2jI86ZPH90m/view?usp=sharing> | `div-letras-para-musicar--ouvir-na-versao-metal-udio.mp3` |
| 20 | Diversos | Letras para musicar | Ouvir na versão reggae (Udio) | Áudio (música gerada) | <https://drive.google.com/file/d/18CttleJxCudAtXJfW12xRrsI6YJ5lCUB/view?usp=sharing> | `div-letras-para-musicar--ouvir-na-versao-reggae-udio.mp3` |
| 21 | Diversos | Oficina de Engenharia de Prompt de IA na prática | Arquivo em PDF (apresentação) | PDF | <https://drive.google.com/file/d/18exvuDQYwHBPbT-gmg-c2r8c3TpGLTx7/view?usp=sharing> | `div-oficina-engenharia-de-prompt--arquivo-em-pdf-apresentacao.pdf` |
| 22 | Diversos | Design Generativo com IA | Arquivo em PDF | PDF | <https://drive.google.com/file/d/1o4dAwLUVy-MAlPTrL0_oVRzNhUyK_NCF/view?usp=sharing> | `div-design-generativo--arquivo-em-pdf.pdf` |
| 23 | Diversos | Design Generativo com IA | Vídeo da palestra | Vídeo | <https://drive.google.com/file/d/11k9RuJwK7erJFze_4Bz2rpkBA8Ks5KG3/view?usp=sharing> | `div-design-generativo--video-da-palestra.mp4` |
| 24 | Diversos | Agente Nicole: IA das Naves do Conhecimento | Certificado da mentoria | PDF | <https://drive.google.com/file/d/1k4eSSch1LUaYGGR9J5z1KRHKVbRp-JRj/view?usp=sharing> | `div-agente-nicole--certificado-da-mentoria.pdf` |
| 25 | Diversos | Programa IA para Elas | Conteúdo ministrado | PDF | <https://drive.google.com/file/d/1W0skRj7s5DyMYZnzXNUd_xuWJNdfMgW9/view?usp=sharing> | `div-ia-para-elas--conteudo-ministrado.pdf` |

## Outros links que podem pedir login ou permissão (não são arquivos para enviar)

Estes não dependem de PDF: são páginas de outras plataformas. Vale conferir na janela anônima se abrem sem login:

- **LinkedIn (links curtos lnkd.in)** — 15 link(s): dev-portfolio-gamificado, div-seminario-inova-ia-2025, div-seminario-ia-gestao-publica, div-claude-impact-lab-rio, div-comunicacao-360, div-rio2c, div-web-summit-rio-2026, div-sbpc-78-reuniao-anual, div-rio-innovation-week, div-festival-ciencia-viva-zona-oeste, div-health-tech-summit-rio, div-fisweek-2026, div-ia-para-elas
- **Figma (protótipos)** — 4 link(s): ux-triplo-brilho, ux-meu-design-system, ux-meu-portfolio
- **Notion** — 1 link(s): ux-bootcampinho-entre-aspas
- **Instagram** — 11 link(s): div-hackathon-ia-coppe-ufrj, div-seminario-inova-ia-2025, div-seminario-ia-fronteira-educacao, div-comunicacao-360, div-web-summit-rio-2026, div-sbpc-78-reuniao-anual, div-rio-innovation-week, div-festival-ciencia-viva-zona-oeste, div-health-tech-summit-rio, div-ia-para-elas

- Protótipos do **Figma** precisam estar com o compartilhamento "Qualquer pessoa com o link pode ver".
- **Notion:** a página precisa estar em "Compartilhar → Publicar na web".
- **LinkedIn/Instagram:** costumam mostrar uma tela de login para quem não tem conta; isso é do próprio serviço e não tem como mudar daqui. Se algum post for importante, o ideal é guardar uma captura ou PDF dele aqui no repositório.
