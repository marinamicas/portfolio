# Manual de atualização e modificação do portfólio

Este manual é para quem está começando a programar. Cada tarefa tem um passo a passo
com o arquivo exato que você vai abrir, o trecho que deve procurar e como conferir se deu certo.

> **Regra de ouro:** altere uma coisa de cada vez, salve, olhe o resultado no navegador
> e só então passe para a próxima. Se algo quebrar, você sabe exatamente o que foi.

> 🆕 **Atualização:** os recortes de Experiências e Formações agora são **dados** (`src/data/experiencias.js` e `formacoes.js`) e os cartões 3D são **desenhados pelo jogo**: não é mais preciso cadastrar coordenadas nem exportar cartões do Figma. O passo a passo novo está na [seção 5.0](#50--passo-a-passo-completo-inserir-recortes-de-experiências-e-formações); o resumo de como tudo funciona está no [README](../README.md).

---

## Sumário

1. [Ferramentas necessárias](#1-ferramentas-necessárias)
2. [Abrindo e rodando o projeto](#2-abrindo-e-rodando-o-projeto)
3. [Entendendo as pastas](#3-entendendo-as-pastas)
4. [Como o jogo funciona (regras)](#4-como-o-jogo-funciona-regras)
5. [Receitas de alteração](#5-receitas-de-alteração)
   - ★ [5.0 Passo a passo completo: inserir recortes de Experiências e Formações](#50--passo-a-passo-completo-inserir-recortes-de-experiências-e-formações)
   - 5.1 Mudar os textos gerais
   - 5.2 Editar um recorte existente (título, texto, links, tags)
   - 5.3 Adicionar um novo recorte
   - 5.4 Remover um recorte
   - 5.5 Imagens de capa
   - 5.5b Busca por tags e piloto automático
   - 5.6 Trocar os contatos do topo e o currículo
   - 5.7 Mudar as cores
   - 5.8 Ajustar a janela presa no chão
   - 5.9 Inventário e progresso salvo
   - 5.10 Botão Resetar, Game Over e "Tentar novamente"
   - 5.11 Rebobinar
   - 5.12 Ruas, placas, câmera e limites do mapa
   - 5.13 Velocidade da bike e força para atropelar
   - 5.14 Gestos, zoom e sensibilidade dos controles
   - 5.15 Guia de navegação e gestos inválidos
   - 5.16 Links externos no visualizador em tela cheia
   - 5.17 Contador de visitantes
   - 5.18 Foto de perfil: miniatura, céu e janela "Sobre"
   - 5.19 Partículas da bike
   - 5.20 SEO, favicon e prévia ao compartilhar
   - 5.21 Easter egg da bicicleta
   - 5.22 Vidas (árvores, onças e recortes)
   - 5.23 Floresta, bichos e neve
   - 5.24 Botões de direção na tela, teclado e arrastar a bike
   - 5.25 Abertura (triângulo neon) e janela inicial de instruções
   - 5.26 Música de fundo e créditos
   - 5.27 Placas de fim de rota
   - 5.28 Bike 3D (cores e formato)
6. [Testando antes de publicar](#6-testando-antes-de-publicar)
7. [Publicando no GitHub Pages](#7-publicando-no-github-pages)
8. [Problemas comuns e soluções](#8-problemas-comuns-e-soluções)
9. [Glossário](#9-glossário)

---

## 1. Ferramentas necessárias

Instale uma vez só:

| Ferramenta | Para quê | Onde baixar |
|---|---|---|
| **Node.js 20 ou mais novo** (recomendado 24 LTS) | Roda o projeto no seu computador | https://nodejs.org |
| **Visual Studio Code** | Editor para abrir e alterar os arquivos | https://code.visualstudio.com |
| **Git** | Salva o histórico das alterações e envia para o GitHub | https://git-scm.com |

Para conferir se o Node foi instalado, abra um terminal e digite:

```bash
node -v
npm -v
```

Se aparecerem números de versão (ex.: `v24.1.0`), está tudo certo.

---

## 2. Abrindo e rodando o projeto

1. Abra o **VS Code**.
2. Vá em **Arquivo → Abrir Pasta…** e escolha a pasta `portfolio`.
3. Abra o terminal dentro do VS Code: menu **Terminal → Novo Terminal**.
4. **Só na primeira vez** (ou quando o `package.json` mudar), instale as dependências:
   ```bash
   npm install
   ```
5. Inicie o servidor de desenvolvimento:
   ```bash
   npm run dev
   ```
6. O terminal vai mostrar um endereço como `http://localhost:5173`. Segure **Ctrl** e clique nele
   (ou copie e cole no navegador).
7. Pronto! Agora, **toda vez que você salvar um arquivo (Ctrl + S), a página atualiza sozinha**.
8. Para parar o servidor, clique no terminal e aperte **Ctrl + C**.

### Abrindo o console do navegador

O console mostra erros e permite testar coisas. No Chrome/Edge aperte **F12** e clique na aba **Console**.

Enquanto o projeto roda com `npm run dev`, existe um atalho de depuração no console:

```js
__game.state       // mostra o progresso (recortes coletados, links visitados)
__game.totems      // lista dos recortes no mapa
__game.bike.body.position  // posição atual da bike (x, y, z)
```

> **Dica para descobrir coordenadas:** pedale até o lugar onde quer colocar algo, digite
> `__game.bike.body.position` no console e anote os valores de `x` e `z`.

---

## 3. Entendendo as pastas

```
portfolio/
├── index.html              ← estrutura da página + SEO (título, descrição, prévia, favicon)
├── public/                 ← arquivos copiados sem alteração
│   ├── favicon.svg         ← ícone da aba
│   ├── apple-touch-icon.png ← ícone 180×180 para iPhone/iPad
│   ├── og-image.jpg        ← imagem de prévia ao compartilhar o link (1200×630)
│   ├── robots.txt, sitemap.xml ← ajudam o Google a indexar
│   ├── som.mp3             ← música de fundo (de Daniel Micas Jardim da Silva)
│   └── docs/               ← currículo em PDF, diplomas/ (PDF do diploma de cada formação) e experiencias/ (PDF, vídeo, áudio e imagem dos botões dos recortes)
├── docs/                   ← este manual e o controle dos links do Google Drive (LINKS-DO-GOOGLE-DRIVE.md): o que já veio para o site e o que falta
├── tests/                  ← testes automáticos (dados, resumo do inventário, piloto automático e jogo no navegador)
├── .github/workflows/      ← publicação (deploy.yml) e verificação automática (verificar-build.yml)
└── src/
    ├── main.js             ← "maestro": junta tudo, roda o loop do jogo, atropelos, batidas e vidas
    ├── data/
    │   ├── experiencias.js ← ★ as 44 Experiências (texto, links, tags, capa)
    │   ├── formacoes.js    ← ★ as 3 Formações
    │   ├── tags.js         ← ★ grupos da janela "Buscar tags"
    │   └── level.js        ← ajustes: ruas, cartões, placas, piloto automático, bike, vidas, floresta, bichos, som…
    ├── styles/main.css     ← aparência do cabeçalho, botões, janelas, controles na tela, rebobinar
    ├── assets/
    │   ├── images/         ← ★ FOTO DE PERFIL (profile.jpeg)
    │   ├── covers/         ← ★ CAPAS dos recortes (a imagem da esquerda de cada slide)
    │   ├── cutouts/        ← imagens de placas, avatar, horizonte e decoração
    │   └── ui/icons/       ← ícones do topo (LinkedIn, GitHub, e-mail…)
    ├── core/
    │   ├── state.js        ← inventário e vidas salvos na aba do navegador
    │   ├── timeMachine.js  ← rebobinar (estilo Matrix), viagens pelo inventário, reset do mundo
    │   ├── CameraRig.js    ← câmera que segue a bike o tempo todo
    │   ├── input.js        ← teclado + botões na tela (mesmo comando), zoom e sensibilidades
    │   ├── pointerControls.js ← arrastar a bike (botões ocultos), pinça e toque duplo
    │   ├── device.js       ← descobre se o visitante usa dedo (celular) ou mouse (PC)
    │   ├── invalidGestures.js ← percebe gestos que o site não suporta
    │   ├── physics.js      ← física (gravidade, colisões)
    │   ├── route.js        ← planejador da rota do piloto automático (sem 3D)
    │   ├── visitors.js     ← contador de visitantes
    │   └── stage.js        ← cena 3D, luzes, câmera e a área do canvas (abaixo do cabeçalho)
    ├── world/
    │   ├── totems.js       ← os cartões colecionáveis (textura sob demanda) e a explosão em papel
    │   ├── autopilot.js    ← piloto automático: linha neon da rota, marcadores e direção da bike
    │   ├── bike.js         ← a bike 3D (modelo, velocidade, curvas, arraste, placas magnéticas)
    │   ├── intro.js        ← abertura: triângulo neon e bike saindo da terra
    │   ├── forest.js       ← árvores (com colisão) e flores triangulares
    │   ├── critters.js     ← borboletas, pássaros, coelhos e onças (as onças tiram vida)
    │   ├── snow.js         ← neve de triângulos
    │   ├── particles.js    ← rastro de partículas da bike e explosões de terra
    │   └── environment.js  ← chão, ruas, prismas, placas, placas de fim de rota, horizonte
    ├── ui/
    │   ├── onboarding.js   ← janela inicial com as instruções e o botão do currículo
    │   ├── controls.js     ← botões de direção na tela (◀ ▶ ▲ ▼ ⚡) e o botão 🎮
    │   ├── audio.js        ← música de fundo e botão de som com os créditos
    │   ├── matrix.js       ← chuva de caracteres verdes do rebobinar
    │   ├── profile.js      ← foto de perfil: miniatura, foto no céu e janela "Sobre a Marina"
    │   ├── screens.js      ← cabeçalho (barra e vidas) e janelas: item, inventário, zerou, game over, fim das vidas, resetar
    │   ├── viewer.js       ← visualizador em tela cheia: links "Saiba mais", PDFs e vídeo/áudio/imagem do site
    │   ├── pins.js         ← janelas presas no chão depois que o recorte é destruído (com o "Saiba Mais")
    │   ├── detail.js       ← página "Saiba Mais" montada dos dados (#/saiba-mais/<id>)
    │   ├── search.js       ← janela "Buscar tags" e barra da rota
    │   ├── guide.js        ← instruções de jogo (celular x PC, botões x arrastar) e guia de gestos
    │   ├── modal.js        ← a janela flutuante (abrir/fechar)
    │   └── effects.js      ← avisos (toast), papeizinhos e clarão vermelho de dano
    └── utils/              ← cards.js (desenha o cartão 3D), covers.js, tagIndex.js, richText.js, hosts.js (sites que não abrem no jogo), texturas e helpers
```

**Na maioria das vezes você só vai mexer em 4 lugares:**

1. `src/data/experiencias.js` e `src/data/formacoes.js` → os recortes (texto, links, tags); `src/data/level.js` → ajustes do jogo (textos gerais, ruas, bike, vidas, floresta, som).
2. `src/assets/covers/` e `src/assets/images/` → imagens (capas dos recortes e foto de perfil).
3. `index.html` → contatos do topo e textos de SEO.
4. `public/` → favicon, prévia de compartilhamento e currículo.

> Todos os arquivos de código têm comentários em português explicando cada função,
> variável e evento. Antes de mudar algo, leia o cabeçalho do arquivo: ele tem uma lista
> "Onde mexer" com os ajustes mais comuns.

---

## 4. Como o jogo funciona (regras)

Entender as regras ajuda a saber onde mexer:

0. **Abertura**: ao carregar a página, um triângulo neon é desenhado no chão e a bike sai da terra de dentro
   dele. Em seguida aparece a **janela de instruções**, adaptada ao aparelho (celular ou computador) e ao modo
   de controle, com um botão grande **"Ver o currículo agora"** para quem não quer jogar.
1. **Atropelar um recorte**: a bike precisa estar em movimento. O cartão (desenhado pelo jogo a partir dos dados) explode em
   pedaços de papel, entra no **inventário**, **devolve 1 vida** e abre uma janela com o resumo. Depois da explosão o botão
   **"Saiba Mais"** abre a **página completa** do recorte (capa, título, data, tags, texto e links), com endereço próprio
   `#/saiba-mais/<id>`.
1b. **Busca por tags e piloto automático**: o botão **Buscar tags** do topo lista as etiquetas dos recortes; ao escolher
   algumas, o jogo traça uma linha neon no chão até os recortes encontrados e, com o **piloto automático**, a bike vai
   sozinha explodindo todos eles (e só eles). Qualquer comando manual devolve o controle.
   O primeiro recorte ("Marina Micas Jardim") abre a janela **"Sobre a Marina"**.
2. **Janela presa no chão**: depois da explosão, uma versão pequena da janela fica fixa no chão, ao lado
   de onde o recorte estava. O link "Saiba mais" dela pode ser clicado a qualquer momento.
3. **Estado final mantido**: o que já foi capturado **continua destruído** (com a janela no chão) mesmo
   quando você:
   - rebobina para a bifurcação;
   - rebobina para o início;
   - escolhe "Manter o inventário" ao tentar novamente;
   - recarrega a página (F5) na mesma aba.
4. **Reset completo pelo menu ⟲ Rebobinar → ↺ Resetar tudo** (pede confirmação) ou por Tentar novamente →
   **Resetar tudo**. Só aí o inventário é apagado e os recortes voltam a ficar de pé.
4b. **Vidas**: começa com 6 (♥ no cabeçalho). Bater numa árvore ou encostar numa onça tira 1; explodir um
   recorte devolve 1 (até o máximo de 6). Com zero vidas aparece **"Fim das vidas!"** com "Tentar novamente",
   "Ver currículo" e "Ir aos contatos". Tentar novamente enche as vidas.
5. **Game Over só ao tentar sair da página**: se a pessoa tenta fechar ou recarregar a aba sem 100% do
   inventário, o navegador mostra o aviso nativo dele ("Sair do site?"). Se ela escolher **ficar**, aparece o
   **Game Over** com "Continuar jogando", "Tentar novamente" e "Ir aos contatos".
   - Com o inventário **completo**, nenhum aviso aparece.
   - O texto do aviso nativo não pode ser mudado (regra dos navegadores).
   - No celular, principalmente no iPhone, os navegadores muitas vezes não mostram esse aviso.
6. **Tentar novamente / Jogar de novo** faz uma segunda pergunta:
   - **Manter o inventário** → a bike volta ao ponto de partida e tudo o que foi conquistado continua;
   - **Resetar tudo** → apaga o inventário e remonta todos os recortes.
   - Se o inventário estiver vazio, não pergunta nada: só volta ao início.
7. **Onde o progresso fica salvo**: no `sessionStorage` do navegador. Vale enquanto a aba estiver aberta;
   fechar a aba apaga tudo. Nada é enviado para servidor.
8. **Controles e zoom**:

   | Ação | Computador | Celular/tablet |
   |---|---|---|
   | Virar | ◀ ▶ na tela, ou A D / setas laterais | ◀ ▶ na tela |
   | Pedalar / frear e ré / turbo | ▲ / ▼ / ⚡ na tela, ou W / S / Shift | ▲ / ▼ / ⚡ na tela |
   | Arrastar a bike (só com os botões **ocultos** no 🎮) | clicar na bike e arrastar | tocar na bike e arrastar |
   | Zoom | roda do mouse, pinça no trackpad, teclas + e − | pinça com dois dedos |
   | Zoom normal | duplo clique ou tecla 0 | toque duplo |
   | Ajuda | botão **? Ajuda** | botão **? Ajuda** |

   - A **câmera segue a bike o tempo todo** (não existe mais "arrastar o cenário").
   - O **teclado está sempre ativo** (acessibilidade) e as teclas funcionam juntas (ex.: W + A).
   - Com os **botões na tela visíveis**, tocar/arrastar a bike não a move. Ocultando os botões (🎮),
     arrastar volta a funcionar: a bike pedala até o ponto apontado.

9. **Guia de navegação**: se a pessoa tenta um gesto que o site não suporta (clicar/tocar no mapa várias
   vezes, botão direito, três dedos, segurar o dedo parado, deslizar para os lados, apertar teclas sem
   função), aparece um guia com as instruções do aparelho dela. O botão **"Não mostrar esta dica
   novamente"** grava a escolha no `localStorage`, que continua valendo mesmo depois de fechar o navegador.

---

## 5. Receitas de alteração

### 5.0 ★ Passo a passo completo: inserir recortes de Experiências e Formações

Esta é a tarefa mais frequente do portfólio. Desde a atualização gamificada, você só precisa de **três lugares** (e nunca de coordenadas):

| O quê | Onde |
|---|---|
| O **cadastro** do recorte (título, data, texto, links, tags, nome da capa) | `src/data/experiencias.js` (Experiências) ou `src/data/formacoes.js` (Formações) |
| A **capa** (a imagem da esquerda do slide) | `src/assets/covers/` |
| (Só se criar tags novas e quiser organizá-las) o **grupo da tag** | `src/data/tags.js` |

O **cartão 3D é desenhado pelo jogo** a partir do cadastro: você **não** exporta mais cartão do Figma. Inventário, porcentagem de "Conhecimento sobre Marina", vidas, janela presa no chão, explosão em papel, página **"Saiba Mais"**, busca por tags, piloto automático e "Você zerou!" se ajustam **sozinhos**. A posição na rua vem da **data** (`sort`) e a ordem é **cronológica decrescente**: o **mais recente** fica perto da bifurcação e o **mais antigo** no fim da rua. No **inventário**, no **resumo** e na **busca por tags**, as três ruas de Experiências aparecem **juntas, numa lista única do mais recente ao mais antigo** (com a rua ao lado da data), e as Formações numa lista própria; nos botões ← / → do "Saiba Mais" a ordem é a da rua.

> As ruas têm **contagem fixa**: UX/UI Design = 17, Desenvolvimento = 5, Diversos = 22, Formações = 3. Ao adicionar ou remover um recorte, o teste `npm test` avisa que a contagem mudou. Se foi de propósito, atualize os números em `tests/dados.test.mjs` (`EXPECTED`).

---

#### Passo 1 — Preparar a capa

1. Exporte a imagem da esquerda do slide em **WebP** (aceita também PNG, JPG e AVIF), com cerca de **640 px de largura**, proporção próxima de **1,3 : 1** e **até ~150 KB**. No navegador, sem instalar nada: <https://squoosh.app>.
2. Dê o mesmo nome do `id` que vai escolher (ex.: `ux-meu-novo-projeto.webp`), sem espaços e sem acentos.
3. Coloque o arquivo em `src/assets/covers/`.

No cartão 3D a capa preenche o quadro (o excesso é cortado nas bordas); na página "Saiba Mais" ela aparece inteira.

#### Passo 2 — Abrir o arquivo de dados e copiar um recorte parecido

1. Abra `src/data/experiencias.js`.
2. Procure o bloco da rua certa: ele começa com um comentário como `/* ══════════ UX/UI DESIGN · 17 recortes ══════════ */` (também existem `DESENVOLVIMENTO` e `DIVERSOS`).
3. Copie **um recorte inteiro** (da `{` até a `},`) e cole logo abaixo dele. A ordem dentro do arquivo não importa.

#### Passo 3 — Preencher os campos

```js
{
  id: 'ux-meu-novo-projeto',
  slide: 50,
  group: 'design',
  title: 'Meu novo projeto de UX',
  date: '10/03/27',
  sort: '2027-03-10',
  cover: 'ux-meu-novo-projeto.webp',
  tags: ['UX/UI Design', 'Figma', 'Prototipação', '2027'],
  paragraphs: [
    'Primeiro parágrafo, com [um link](https://exemplo.com) no meio do texto.',
    'Segundo parágrafo. Para ligar a outro recorte: [veja também](#/saiba-mais/ux-minha-marca).',
  ],
  links: [
    { label: 'Protótipo no Figma', url: 'https://www.figma.com/…' },
  ],
},
```

| Campo | Para quê | Regras |
|---|---|---|
| `id` | Nome único do recorte; vira o endereço `#/saiba-mais/<id>` | Só letras minúsculas sem acento, números e hífen. Nunca repita. |
| `slide` | (opcional) número do slide de origem | Só para você se orientar. |
| `group` | Rua onde o recorte fica | Exatamente `'design'`, `'desenvolvimento'` ou `'diversos'`. |
| `title` | Título completo (página "Saiba Mais") | Texto livre. |
| `short` | (opcional) título curto do cartão 3D | Use quando o título for muito longo. |
| `date` | Data mostrada | Texto livre (`'04 a 07/08/26'`). |
| `sort` | Ordem na rua (e em todas as listas) | `'AAAA-MM-DD'`. A ordem é cronológica **decrescente**: o mais recente fica perto da bifurcação e o mais antigo no fim da rua. Em período (`'04 a 07/08/26'`), use a data **final**. Precisa bater com `date` (o `npm test` confere). A ordem em que o recorte está escrito no arquivo não importa. |
| `cover` | Nome do arquivo da capa | Igual ao arquivo em `src/assets/covers/`, com extensão. |
| `summary` | (opcional) resumo do cartão e da janela | Sem ele, usa o início do 1º parágrafo. |
| `tags` | Etiquetas da busca | Pelo menos 3. A 1ª é a **categoria** (`'UX/UI Design'`, `'Desenvolvimento'` ou `'Diversos'`); a última costuma ser o **ano**. |
| `paragraphs` | Texto completo da página "Saiba Mais" | Lista de parágrafos. Link no texto: `[texto](https://…)`. Atalho: `[texto](#/saiba-mais/id)`. |
| `links` | Botões de link da página | `{ label, url }`; use `[]` se não houver. A `url` pode ser um endereço (`https://…`) ou um arquivo do próprio site, como `'./docs/experiencias/<arquivo>.pdf'` (veja "Arquivos dos botões", abaixo). |
| `related` | (opcional) ids que aparecem em "Veja também" | Precisam existir. |

Cuidados de escrita: cada campo termina com **vírgula**; cada recorte termina com `},`; textos ficam entre **aspas simples** `'…'` (se o texto tiver uma aspa simples, escreva-o entre crases `` `…` `` ou troque por ’).

#### Passo 4 — Salvar e ver no jogo

1. Salve (Ctrl + S). Com `npm run dev` rodando, a página atualiza sozinha.
2. Clique em **Buscar tags**, escolha a tag nova (ou o ano) e toque **▶ Piloto automático**: a bike vai até o recorte, explode e deixa o botão **"Saiba Mais"** no chão. Abra a página e confira capa, título, data, tags, texto e links.

#### Passo 5 — Rodar o teste

`npm test` (ou veja o resultado na aba **Actions** do GitHub, depois de enviar). Ele confere ids únicos, capas existentes, links, `related`, tags, as contagens 17/5/22/3, o PDF do diploma de cada formação, a **ordem cronológica decrescente** de cada rua (e se `sort` bate com `date`), os arquivos ligados por `./docs/…` e o resumo do inventário. Ele também **avisa** (⚠, sem falhar) sobre arquivo sobrando em `public/docs/experiencias/` e sobre botões que ainda apontam para o Google Drive/Docs.

#### Arquivos dos botões (PDF, vídeo, áudio e imagem do próprio site)

Quando o arquivo de um botão está no Google Drive e exige permissão, o visitante vê "Você precisa de permissão". Para evitar isso, o arquivo fica **dentro do site**:

1. Coloque o arquivo em `public/docs/experiencias/`. Nome sugerido: `<id-do-recorte>--<descrição>.<extensão>` (só letras minúsculas sem acento, números, hífen e ponto).
2. No `links` do recorte, escreva o caminho: `{ label: 'Arquivo em PDF', url: './docs/experiencias/<arquivo>.pdf' }`. Atenção: o caminho **começa com `./docs/`**, sem `public/`.
3. Formatos aceitos pelo visualizador: **PDF**, **vídeo** (`.mp4`, `.webm`, `.m4v`, `.mov`), **áudio** (`.mp3`, `.m4a`, `.aac`, `.ogg`, `.wav`) e **imagem** (`.jpg`, `.png`, `.webp`, `.gif`, `.avif`). Recomendado: vídeo em **MP4 (H.264/AAC)** e áudio em **MP3**.
4. O GitHub não aceita arquivo acima de **100 MB** (o `npm test` falha acima de 95 MB). Para vídeo maior, use um link do YouTube "não listado".
5. Rode o `npm test`: ele falha se o arquivo ligado não existir e avisa se sobrar arquivo na pasta.

Os **4 links que ainda estão no Google** e os links do Google que existem **dentro de PDFs** (como o currículo) estão no arquivo `docs/LINKS-DO-GOOGLE-DRIVE.md`, com o que enviar para cada um.

#### Formações

Mesma ideia, no arquivo `src/data/formacoes.js`, com mais um campo: `institution` (instituição). `group` é sempre `'formacoes'` e a 1ª tag é `'Formações'`. O `sort` é o fim do curso (AAAA-MM-DD) e a rua vai do mais recente ao mais antigo (PUC Minas, FEUC, FAETERJ-Rio).

- **Capa:** a imagem do diploma (do slide). Ponha o arquivo em `src/assets/covers/` e escreva o nome em `cover`. Sem imagem, use `cover: null` e `emblem: 'Sigla'` (o jogo desenha um emblema).
- **Diploma em PDF:** coloque o arquivo em `public/docs/diplomas/` e acrescente em `links` o botão `{ label: 'Diploma (PDF)', url: './docs/diplomas/nome-do-arquivo.pdf' }`. O `npm test` falha se uma formação ficar sem esse botão ou se o arquivo não existir.
- ⚠️ O PDF fica **público** no site. Diplomas costumam trazer RG, data de nascimento e filiação: confira antes de publicar e, se quiser, troque por uma versão com esses dados cobertos (mesmo nome de arquivo).

---

#### Problemas comuns

| Sintoma | Causa provável | Como resolver |
|---|---|---|
| Tela em branco / erro vermelho no `npm run dev` | Faltou vírgula, aspa ou chave no arquivo de dados | Veja a linha citada no erro; compare com um recorte vizinho. |
| `npm test`: "esperado 17 recortes, encontrado 18" | Você adicionou/removeu um recorte (aviso de propósito) | Se foi intencional, atualize `EXPECTED` em `tests/dados.test.mjs`. |
| `npm test`: "a capa … não existe" | Nome do `cover` diferente do arquivo, ou arquivo em outra pasta | Confira nome, extensão e pasta `src/assets/covers/`. |
| O cartão mostra um espaço lilás no lugar da imagem | Mesmo caso acima | Idem. |
| Tag nova aparece em "Outras" na busca | Ela não está em nenhum grupo de `src/data/tags.js` | Acrescente-a numa das listas de `TAG_GROUPS` (opcional). |
| A busca não encontra o recorte | A tag foi escrita diferente (`IA` x `Inteligência artificial`) | Reaproveite as tags que já aparecem na janela de busca. |
| Inventário mostra um recorte "fantasma" | `id` repetido | Cada recorte precisa de um `id` diferente. |
| O atalho `[texto](#/saiba-mais/id)` não abre | O `id` não existe | Copie o `id` exato do recorte de destino. |

---

### 5.1 Mudar os textos gerais

**Arquivo:** `src/data/level.js` → procure por `export const TEXTS`.

```js
export const TEXTS = {
  intro: 'texto que aparece em 3D quando o recorte da Marina é atropelado',
  end: 'frase do horizonte, no fim das ruas',
  win: 'texto da janela "Você zerou!"',
  gameOver: 'texto da janela "Game Over!"',
  retry: 'texto da pergunta "Como quer recomeçar?"',
}
```

**Passo a passo:**

1. Troque apenas o que está **entre as aspas simples** `'...'`.
2. Se o seu texto tiver um apóstrofo (ex.: `d'água`), escreva `d\'água` (com barra antes) ou troque as
   aspas externas por crases: `` `d'água` ``.
3. Salve (Ctrl + S) e confira no navegador.

Os textos dos **botões** e dos **títulos** das janelas ficam em `src/ui/screens.js`
(ex.: procure por `Tentar novamente`, `Manter o inventário`, `Resetar tudo`, `Game Over!`).

---

### 5.2 Editar um recorte existente (título, texto, links, tags)

**Arquivo:** `src/data/experiencias.js` (ou `src/data/formacoes.js`). Use Ctrl + F para achar pelo título.

Mude o campo que quiser (`title`, `date`, `summary`, `paragraphs`, `links`, `tags`…). O cartão 3D, a janela, a janela presa no chão, a página "Saiba Mais" e a busca se atualizam sozinhos. Os campos estão explicados no [passo 3 da seção 5.0](#50--passo-a-passo-completo-inserir-recortes-de-experiências-e-formações).

- **Mudar a data** (`date` e `sort`) pode mudar a posição do recorte na rua.
- **Mudar de rua:** troque `group` **e** a 1ª tag (a categoria) e acerte as contagens fixas (veja a nota da 5.0).
- **Mudar o `id`** muda o endereço da página e apaga o "conquistado" guardado no navegador de quem já jogou; troque também nos `related`, nos atalhos `[…](#/saiba-mais/id)` e renomeie a capa.
- **Trocar o texto de um botão ou o endereço:** edite `label` e `url` dentro de `links`.

### 5.3 Adicionar um novo recorte

Siga a [seção 5.0](#50--passo-a-passo-completo-inserir-recortes-de-experiências-e-formações) (capa → copiar um recorte parecido → preencher → salvar → `npm test`).

**Criar uma categoria (rua) nova:** além de um novo `group`, é preciso uma rua em `STREETS` e uma categoria em `GROUPS` (`src/data/level.js`), uma placa em `SIGNS`, um trecho em `ROADS` e as placas de fim de rota em `END_SIGNS`. Atualize também `EXPECTED` e `CATEGORY` em `tests/dados.test.mjs` e a lista de categorias em `src/data/tags.js`. É uma mudança maior: faça uma coisa de cada vez.

### 5.4 Remover um recorte

1. Em `src/data/experiencias.js` (ou `formacoes.js`), apague o bloco inteiro `{ … },`.
2. Apague a capa dele em `src/assets/covers/` (o teste só avisa "capa sem uso").
3. Procure (Ctrl + F) o `id` apagado e retire-o de qualquer `related` ou atalho `[…](#/saiba-mais/id)`.
4. Acerte a contagem fixa da rua (nota da 5.0). Ids antigos guardados no navegador de quem já jogou são ignorados automaticamente.

### 5.5 Imagens de capa

| Quero… | Faça |
|---|---|
| Trocar a capa de um recorte | Substitua o arquivo em `src/assets/covers/` mantendo o nome (Ctrl + F5 se a antiga continuar). Com nome novo, mude também o campo `cover`. |
| Formato e tamanho | WebP (ou PNG/JPG/AVIF), ~640 px de largura, proporção ≈ 1,3 : 1, até ~150 KB. |
| Como a capa aparece | No cartão 3D preenche o quadro e corta o excesso; na página "Saiba Mais" aparece inteira. |
| Capa de uma Formação | É a imagem do diploma do slide. Sem imagem: `cover: null` e `emblem: 'Sigla'` (o jogo desenha um emblema). O PDF do diploma é outro arquivo, em `public/docs/diplomas/` (veja 5.0, "Formações"). |
| Placas, avatar, horizonte, decoração | Continuam em `src/assets/cutouts/` (as pastas de Experiências e Formações foram aposentadas: o cartão agora é desenhado pelo jogo). |

Outros ativos (foto de perfil, favicon, prévia ao compartilhar, ícones, currículo) estão na [seção 5.6](#56-trocar-os-contatos-do-topo-e-o-currículo) e no README, item 6.13.

### 5.5b Busca por tags e piloto automático (novo)

- **Grupos da janela de busca:** `src/data/tags.js` (`TAG_GROUPS`). Tag fora dos grupos aparece em "Outras"; anos entram sozinhos em "Ano".
- **Textos da janela e da barra da rota:** `src/ui/search.js` (`shellHTML`) e o bloco da `#route-bar` em `index.html`.
- **Comportamento do piloto automático** (velocidade, desvios, esquinas): `AUTOPILOT` em `src/data/level.js`; a explicação campo a campo está no README, item 6.9.
- **Página "Saiba Mais":** textos e ordem dos blocos em `pageHTML()` de `src/ui/detail.js`; aparência no bloco "Página Saiba Mais" de `src/styles/main.css`.

### 5.6 Trocar os contatos do topo e o currículo

**Arquivo:** `index.html` → procure por `<nav class="hud-links"`.

1. Troque cada endereço no `href="..."`:
   - `https://www.linkedin.com/in/SEU-PERFIL` → seu LinkedIn;
   - `https://github.com/SEU-USUARIO` → seu GitHub;
   - `mailto:seu-email@exemplo.com` → mantenha o `mailto:` e troque só o e-mail;
   - `https://wa.me/55DDDNUMERO` → `55` + DDD + número, só números (ex.: `https://wa.me/5511999998888`).
2. **Currículo:** coloque o PDF em `public/docs/curriculo-marina-micas.pdf` (nome exato).
3. Os mesmos contatos aparecem automaticamente nas janelas "Você zerou!" e "Contatos"
   (elas copiam o topo da página), então você só precisa alterar em um lugar.

Para trocar um ícone, substitua o arquivo SVG em `src/assets/ui/icons/` mantendo o mesmo nome.

---

### 5.7 Mudar as cores

As cores estão em **dois lugares** e devem ser trocadas nos dois para ficarem iguais:

1. **Mundo 3D:** `src/data/level.js` → `export const PALETTE`.
2. **Janelas, botões e HUD:** `src/styles/main.css` → bloco `:root` no topo do arquivo.

```css
:root {
  --black: #0d0b10;
  --purple: #6b2fd6;   /* cor de destaque */
  --lilac: #c9b6ff;
  --white: #f5f2ea;
}
```

As cores são códigos hexadecimais (`#RRGGBB`). Use um seletor como https://htmlcolorcodes.com para escolher.

---

### 5.8 Ajustar a janela presa no chão

**Arquivo de comportamento:** `src/ui/pins.js`  
**Arquivo de aparência:** `src/styles/main.css` → bloco `Janelas presas no chão`.

| Quero… | Onde mudar |
|---|---|
| Que ela apareça de mais longe / mais perto | `const MAX_DIST = 55` em `pins.js` (em metros). `FADE_DIST` é onde começa a ficar transparente. |
| Mudar o lado da rua onde ela fica | Em `createPin`, a linha `new THREE.Vector3(x + ROAD_WIDTH / 2 + 0.5, 0, z)`. Troque o `+` antes de `ROAD_WIDTH` por `-` para o lado esquerdo. |
| Que ela fique maior quando a bike está perto | `pin.card.style.scale = clamp(16 / dist, 0.55, 1)`: `0.55` é o tamanho mínimo, `1` o máximo. |
| Largura da janela | `.pin-card { width: 250px; ... }` no CSS |
| Quantidade de linhas do texto | `-webkit-line-clamp: 3; line-clamp: 3;` no CSS |
| Cor do botão "Saiba Mais" | `.pin-card .btn { background: var(--purple); ... }` no CSS. O botão abre a página `src/ui/detail.js`. |
| Tempo até ela aparecer depois do atropelo | Em `src/main.js`, função `hitTotem`: `showPin(totem, 1.2)`. O `1.2` é o atraso em segundos. |

O primeiro recorte ("Marina Micas Jardim", apresentação) também deixa uma janela no chão, no mesmo
visual dos outros, com o texto de apresentação e o botão "Ver currículo".

---

### 5.9 Inventário e progresso salvo

**Arquivo:** `src/core/state.js`.

- `state.collected` → lista dos ids dos recortes atropelados.
- `state.links` → lista dos ids cujo "Saiba mais" já foi clicado.
- `state.won` → se a janela "Você zerou!" já apareceu.
- `state.lives` → vidas restantes (0 a 6).

Funções principais:

| Função | O que faz |
|---|---|
| `collect(id)` | Adiciona o recorte ao inventário (só conta uma vez). |
| `markLink(id)` | Marca que o "Saiba mais" foi aberto (janela grande ou janela do chão). |
| `loseLife(n)` / `gainLife(n)` / `resetLives()` | Tira, devolve ou enche as vidas. |
| `resetProgress()` | Apaga tudo e enche as vidas. Chamada pelo menu Rebobinar → ↺ Resetar tudo (depois da confirmação) ou por "Resetar tudo". |

O contador do botão **Inventário** e a barra **"Conhecimento sobre Marina"** são atualizados sozinhos
toda vez que o estado muda (função `updateHUD` em `src/ui/screens.js`).

**Botão "Emitir resumo" (janela do Inventário e janela "Você zerou!"):** a cada clique o jogo gera, na hora,
um resumo do que já foi conquistado e o mostra numa janela. Ela tem a porcentagem, os números principais
(recortes, "Saiba Mais" visitados, período), os assuntos mais frequentes, a lista de Experiências (as três ruas juntas, do mais
recente ao mais antigo, com o número de cada rua) e a de Formações, com cada recorte conquistado
(título, data, rua, instituição, resumo curto e atalho "Saiba Mais") e, dos que faltam, só a quantidade
(o resumo não entrega "spoiler"). Os botões da janela:

| Botão | O que faz |
|---|---|
| **Copiar resumo** | Copia o texto simples (para colar numa mensagem ou e-mail). |
| **Baixar (.txt)** | Baixa o mesmo texto como arquivo `resumo-inventario-marina-micas-AAAA-MM-DD.txt`. |
| **Imprimir / salvar PDF** | Abre a impressão só com o resumo; escolha "Salvar como PDF" para gerar o arquivo. |
| **← Inventário** | Volta para a lista de recortes. |

Onde mexer: o texto e os números ficam em `src/utils/resumo.js` (`TOP_TAGS` = quantos assuntos aparecem;
`SUMMARY_MAX` = tamanho máximo do resumo de cada recorte, em caracteres; frases em `buildHeadline()` e
`summaryToText()`); a janela e os botões em `src/ui/resumo.js`; o visual (e a impressão, `@media print`) no bloco
"Resumo do inventário" de `src/styles/main.css`. O botão em si está em `showInventory()` e `showWin()`
(`src/ui/screens.js`, `data-action="summary"`). O teste é `tests/resumo.test.mjs`.

**Testar do zero:** durante o desenvolvimento, para começar sem progresso, use uma destas opções:

- menu **⟲ Rebobinar → ↺ Resetar tudo → Sim, resetar tudo**; ou
- feche a aba e abra de novo; ou
- no console (F12): `sessionStorage.clear()` e depois F5.

**Apagar o progresso de todos os visitantes após uma mudança grande:** troque a versão da chave em
`state.js`:

```js
const STORAGE_KEY = 'mmj-portfolio:v3'  // mude para 'mmj-portfolio:v4'
```

---

### 5.10 Resetar, Game Over, Fim das vidas e "Tentar novamente"

**Arquivo:** `src/ui/screens.js`. O botão **↺ Resetar tudo** fica **dentro do menu ⟲ Rebobinar**
(`index.html`, bloco `.rewind-menu`).

O caminho completo é:

```
Menu "⟲ Rebobinar" → "↺ Resetar tudo"
   └── showResetConfirm()  → "Resetar o jogo?" [Sim, resetar tudo] [Cancelar]
         └── Sim → rewind('start', { fresh: true })  (apaga o inventário, enche as vidas e remonta os recortes)

Vidas chegaram a zero (árvore/onça)
   └── showLivesOver() → "Fim das vidas!" [Tentar novamente] [Ver currículo] [Ir aos contatos]
         └── fechar sem escolher → volta ao início mantendo o inventário, vidas cheias

Fechar/recarregar a aba (evento "beforeunload")
   ├── inventário completo → sai sem aviso
   └── faltam recortes     → aviso nativo do navegador
         ├── "Sair"  → a página fecha
         └── "Ficar" → showGameOver() → [Continuar jogando] [Tentar novamente] [Ir aos contatos]

[Tentar novamente] ou [Jogar de novo]
   └── showRetryChoice()
         ├── inventário vazio → volta direto ao início
         └── senão pergunta:
               [Manter o inventário] → restartKeep()                      (mantém tudo, enche as vidas)
               [Resetar tudo]        → rewind('start', { fresh: true })  (apaga tudo)
```

**Como os botões funcionam:** cada botão tem um atributo `data-action="nome"`. No fim do arquivo há um
`switch` que decide o que fazer com cada nome:

```js
switch (el.dataset.action) {
  case 'retry':          showRetryChoice(); break
  case 'restart-keep':   restartKeep(); break
  case 'restart-reset':
  case 'confirm-reset':  rewind('start', { fresh: true }); break
  case 'close':          ui.close(); break
  ...
}
```

**Para criar um botão novo em uma janela:**

1. No HTML da janela, adicione: `<button class="btn" data-action="meu-botao">Meu botão</button>`.
2. No `switch`, adicione:
   ```js
   case 'meu-botao':
     // o que deve acontecer
     break
   ```

**Textos:** confirmação em `TEXTS.resetConfirm`, Game Over em `TEXTS.gameOver` e Fim das vidas em
`TEXTS.livesOver` (`src/data/level.js`).

**Desligar o aviso ao fechar a aba:** em `src/main.js`, apague a linha `enableExitGuard(() => playing)`.

---

### 5.11 Rebobinar

**Arquivo:** `src/core/timeMachine.js`.

- A trajetória da bike é gravada a cada 0,1 s. Rebobinar percorre essa gravação de trás para frente.
- **Para a bifurcação** e **para o início**: a bike volta, os objetos soltos do cenário voltam ao lugar,
  mas **os recortes já conquistados continuam destruídos** e as janelas continuam no chão.
- Só com `{ fresh: true }` (Resetar tudo) a função `resetWorld` remonta os recortes.
- Os pontos de chegada ficam em `src/data/level.js` → `CHECKPOINTS`:
  ```js
  start: { x: 0, z: 0, heading: 0 },    // início
  fork:  { x: 0, z: -30, heading: 0 },  // antes da bifurcação
  ```
- As mensagens que aparecem ao terminar ficam na variável `doneMessage` da função `rewind`.
- **Visual "Matrix"**: enquanto rebobina, a cena fica verde, cai uma chuva de caracteres verdes
  (`src/ui/matrix.js`), a bike solta um rastro verde de "dados" e o letreiro "◀◀ REBOBINANDO" pisca.
  - Velocidade: em `rewind()`, `clamp(total / 45, 0.9, 2.6)` → 45 m/s, entre 0,9 s e 2,6 s.
    Aumente o 45 para rebobinar ainda mais rápido.
  - Caracteres, tamanho e velocidade da chuva: `GLYPHS`, `FONT_PX` e `SPEED` em `matrix.js`.
  - Cor da cena: regra `body.is-rewinding .webgl` no `main.css` (`hue-rotate(70deg)` = verde).

---

### 5.12 Ruas, placas, câmera e limites do mapa

Tudo em `src/data/level.js`:

| Constante | O que controla |
|---|---|
| `ROADS` | Cada rua é um segmento `[[x1, z1], [x2, z2]]`. |
| `ROAD_WIDTH` | Largura das ruas (em metros). |
| `SIGNS` | Placas: texto, posição, imagem e `pull` (ponto para onde a placa "puxa" a bike). |
| `CHECKPOINTS` | Pontos de chegada do rebobinar. |
| `BOUNDS` | Limites do mapa (a bike não passa daqui). |
| `DEFAULT_VIEW` | Posição padrão da câmera em relação à bike. |
| `ZONES` | Áreas onde a câmera muda de enquadramento e mostra um aviso (bifurcação, encruzilhada, horizonte). |

> Se mover uma rua, lembre de mover também os recortes (`x`, `z`) e as placas dessa rua.

---

### 5.13 Velocidade da bike e força para atropelar

- **Velocidade, curva e precisão:** `src/data/level.js` → `export const BIKE`. Teclado e botões na tela
  usam **exatamente** estes números:
  ```js
  maxSpeed: 10,       // m/s normal (▲ / W)
  boostSpeed: 16,     // m/s com turbo (⚡ / Shift)
  reverseFactor: 0.4, // ré = 40% da velocidade
  accel: 6,           // arrancada (maior = mais rápida)
  brake: 9,           // frenagem ao soltar (maior = para mais rápido)
  turnRate: 2.4,      // curva em rad/s (maior = vira mais rápido)
  pivotFactor: 0.45,  // parada, gira no lugar a 45% da curva (ajuste fino)
  turnSmoothing: 14,  // suavidade da curva (maior = resposta mais seca)
  drag: { speedPerMeter: 2.2, maxSpeed: 12, deadZone: 0.6, turnRate: 9 }, // arrastar com o dedo/mouse
  ```
- **Velocidade mínima para atropelar:** `src/world/totems.js`:
  ```js
  const HIT_SPEED = 2
  ```
  Aumente para exigir mais embalo; diminua para atropelar mesmo devagar.

---

### 5.14 Gestos, zoom e sensibilidade dos controles

**Arquivo das sensibilidades:** `src/core/input.js` → objeto `SETTINGS` no topo do arquivo.

```js
export const SETTINGS = {
  zoom: { wheel: 0.0014, trackpadPinch: 0.012, key: 0.16 },
  drag: { bikeHitRadius: 48 },
  tap: { maxMove: 10, maxTime: 260, doubleGap: 320 },
  longPressMs: 900,
}
```

| Quero… | O que mudar |
|---|---|
| Facilitar "pegar" a bike com o dedo (botões ocultos) | Aumente `drag.bikeHitRadius` (em pixels, ex.: `60`). |
| Zoom da roda do mouse mais rápido | Aumente `zoom.wheel` (ex.: `0.002`). |
| Zoom da pinça do trackpad mais suave | Diminua `zoom.trackpadPinch` (ex.: `0.008`). |
| Cada toque em + / − dar mais zoom | Aumente `zoom.key`. |
| Toque duplo mais fácil de acertar | Aumente `tap.doubleGap` (em milissegundos). |

**A câmera segue a bike o tempo todo.** Quão "colada" ela fica: `rig.lag` em `src/main.js`
(`8` jogando, `14` no rebobinar; maior = cola mais). O ângulo de visão fica em `DEFAULT_VIEW` (`level.js`).

**Limites e suavidade do zoom:** `src/core/CameraRig.js`, no `constructor`:

```js
this.zoomLimits = { min: 0.45, max: 1.9 }  // min = mais perto da bike; max = mais longe
this.zoomSmoothing = 14                    // maior = segue o gesto mais rápido; menor = mais "macio"
```

**Efeito cinematográfico do atropelo:** `src/main.js` → função `cinematicHit()`.
`timeScale: 0.12` é o quanto o tempo desacelera (0.12 = 12% da velocidade normal) e `'+=0.35'` quanto tempo
ele fica lento. A aproximação da câmera fica em `cinematicPunch()`, no `src/core/CameraRig.js`
(`strength = 0.72` = a câmera chega a 72% da distância normal).

**Como funciona por dentro (para curiosos):** os eventos de toque, mouse e roda só *anotam* o movimento.
Uma vez por quadro (60 vezes por segundo), o loop do jogo em `src/main.js` pega o total com
`consumeZoom()` e entrega à câmera. Por isso o zoom fica liso mesmo com muitos eventos por segundo.

---

### 5.15 Guia de navegação e gestos inválidos

**Textos do guia:** `src/ui/guide.js`.

- `GUIDES.touch` → instruções para celular/tablet.
- `GUIDES.desktop` → instruções para mouse, teclado e trackpad.
- Cada linha é `['ícone', 'Ação', 'Explicação']`. Para acrescentar uma, copie uma linha e mude os textos.
- `REASONS` → a frase em destaque que explica qual gesto não funcionou.
- `COOLDOWN_MS = 30000` → tempo mínimo (em ms) entre dois guias automáticos.

**Quando o guia aparece:** `src/core/invalidGestures.js` → objeto `RULES`.

```js
tap:   { threshold: 3, windowMs: 3000 },  // 3 toques soltos em até 3 segundos
click: { threshold: 3, windowMs: 3000 },  // 3 cliques soltos em até 3 segundos
'unsupported-key': { threshold: 4, windowMs: 3000 },
```

- `threshold` = quantas vezes o gesto precisa se repetir.
- `windowMs` = em quanto tempo (milissegundos).
- Para o guia aparecer **menos**, aumente `threshold`. Para desligar um tipo de gesto, apague a linha dele.

**"Não mostrar esta dica novamente":** grava `mmj-portfolio:hide-gesture-guide` no `localStorage`.
Para ver o guia automático de novo durante os testes, use uma das opções:

- botão **? Ajuda** → **Voltar a mostrar dicas automáticas**; ou
- no console (F12): `localStorage.removeItem('mmj-portfolio:hide-gesture-guide')`.

**Testar a versão de celular no computador:** no Chrome, aperte F12 → clique no ícone de celular/tablet
(**Toggle device toolbar**, ou Ctrl + Shift + M) → recarregue a página. Segure **Shift** e arraste para
simular a pinça com dois dedos.

---

### 5.16 Links externos no visualizador em tela cheia

**Arquivo:** `src/ui/viewer.js`.

Links para outro site, PDF, vídeo, áudio, imagem, e-mail ou telefone (por exemplo, os "Saiba mais" dos recortes) são interceptados e
abertos por cima do jogo, em tela cheia. O jogo fica pausado e, ao fechar (botão **✕ Voltar ao jogo**, tecla **Esc**
ou botão **voltar** do celular), tudo continua exatamente de onde parou.

**Exceção: os contatos do topo** (LinkedIn, GitHub, e-mail, WhatsApp e currículo) têm `data-viewer-skip` e abrem
**direto** no destino, em nova aba; o e-mail abre o app de e-mail. Como as janelas "Zerou", "Contatos" e "Sobre"
copiam o topo da página, elas seguem a mesma regra. Para um contato voltar ao visualizador, apague
`data-viewer-skip` e `target="_blank"` dele no `index.html`.

| Tipo de link | O que aparece |
|---|---|
| Site comum (ex.: portfólio no Behance, artigo) | O site dentro de um quadro (iframe) |
| YouTube / Vimeo | O player de vídeo (o endereço é convertido para a versão "embed") |
| PDF | No computador, o PDF no leitor do navegador. No celular, um cartão com "Abrir PDF" (leitor do aparelho, nova aba) e "Baixar": celulares não mostram PDF dentro da página e o visualizador do Google recusa arquivos grandes |
| Vídeo, áudio ou imagem **do próprio site** (ex.: `./docs/experiencias/x.mp4`) | Um player do navegador (`<video>`, `<audio>` ou `<img>`) com o botão "Baixar", em qualquer aparelho. Enquanto um vídeo ou áudio está aberto, a **música de fundo pausa** (evento `portfolio:media`, ouvido por `src/ui/audio.js`) e volta ao fechar. Formatos reconhecidos: lista `MEDIA_TYPES` em `viewer.js` |
| E-mail / telefone | Cartão com o endereço, "Copiar" e "Abrir app de e-mail" / "Ligar" |
| LinkedIn (inclusive os **links curtos `lnkd.in/p/…`**), GitHub, WhatsApp, Instagram… | Cartão com o link e "Copiar" (esses sites proíbem ser exibidos dentro de outras páginas) |

**Um site novo aparece em branco, ou com "A conexão com … foi recusada"?** Ele proíbe exibição em iframe. Adicione o domínio na lista
`NO_IFRAME_HOSTS` em `src/utils/hosts.js` (ex.: `'behance.net'`). A partir daí, ele mostra o cartão com
"Copiar link" em vez do quadro vazio.

⚠️ **Links curtos** (como `lnkd.in`, do LinkedIn) precisam do domínio **do link curto** na lista: o navegador só descobre
para onde ele leva depois de carregar o quadro. É por isso que `lnkd.in` está lá junto de `linkedin.com`. O `npm test`
confere todos os links do LinkedIn dos recortes e falha se algum abrir num quadro.

**Quero que um link específico funcione normalmente (sem visualizador):** adicione o atributo
`data-viewer-skip` no `<a>`.

---

### 5.17 Contador de visitantes

**Arquivos:** `src/core/visitors.js` (comunicação com a API) e `VISITORS` em `src/data/level.js` (configuração).

Aparece embaixo da barra de conhecimento e na tela inicial:
`Visitantes: X únicos · Y visualizações (desde DD/MM/AAAA)`.

- **Únicos:** soma 1 só na primeira visita de cada aparelho/navegador (marca salva no `localStorage`).
  Limpar os dados do navegador ou usar outro navegador conta como um visitante novo.
- **Visualizações:** soma 1 toda vez que o site é aberto ou recarregado, mesmo no mesmo aparelho.
- **Em desenvolvimento** (`npm run dev`) os números só são lidos, nunca somados.
- O serviço usado é o **Abacus** (https://abacus.jasoncameron.dev): gratuito, sem cadastro.

**Mudar a data de início:** em `level.js`, troque `since: '2026-10-22'` (formato AAAA-MM-DD).

**Zerar a contagem** (feito em 22/10/2026): troque o `namespace` por um nome novo, de preferência com a
data (ex.: `'marinamicas-portfolio-2027-01-01'`), e ajuste `since`. Os números começam do zero e todos os
aparelhos voltam a contar como visitantes únicos (a marca do aparelho inclui o namespace).
Em `npm run dev`, um namespace novo mostra "0" e o console registra um erro 404: é normal, o serviço só
cria o contador na primeira visita ao site publicado.

**Se o serviço sair do ar:** o texto vira "Visitantes: indisponível no momento" e o jogo continua normal.
Para trocar de serviço, só a função `call()` em `visitors.js` precisa mudar.

---

### 5.18 Foto de perfil: miniatura, céu e janela "Sobre"

**Arquivos:** `src/assets/images/profile.jpeg` (a foto), `PROFILE` em `src/data/level.js` (configuração),
`src/ui/profile.js` (comportamento) e os blocos "Foto de perfil" em `src/styles/main.css` (aparência).

A mesma foto aparece em três lugares:

1. **Miniatura** no canto superior esquerdo (clicar abre a janela "Sobre a Marina").
2. **Céu:** bem transparente, atrás do cenário, com os **olhos sempre visíveis** na tela.
3. **Janela "Sobre a Marina":** foto maior, apresentação, easter egg da bike e contatos.

**Passo a passo para colocar a foto:**

1. Salve a foto como `src/assets/images/profile.jpeg` (ou `.jpg`/`.png`/`.webp`; nesse caso troque o nome em
   `PROFILE.image`). Prefira o rosto bem visível e até 1600 px no maior lado.
2. Abra `http://localhost:5173/?olhos`. Uma **mira vermelha** marca o ponto onde os olhos devem ficar.
3. Em `level.js`, ajuste `eyes` até a mira ficar sobre os olhos:
   ```js
   eyes: { x: 0.5, y: 0.36 }, // 0 = esquerda/topo da FOTO, 1 = direita/base
   ```
   Salve e veja a página atualizar. Aumente `y` se a mira ficou acima dos olhos; diminua se ficou abaixo.
4. Redimensione a janela e teste no modo celular (F12 → Ctrl + Shift + M): a mira continua sobre os olhos.
5. Tire o `?olhos` do endereço quando terminar.

| Quero… | O que mudar em `PROFILE` |
|---|---|
| Olhos em outro ponto da tela | `anchor: { x: 0.5, y: 0.3 }` (0.3 = a 30% da altura da janela) |
| Foto mais ou menos visível no céu | `sky.opacity` (0.15 sutil … 0.4 forte) |
| Foto sumindo mais cedo/tarde na parte de baixo | `sky.fadeFrom` (onde começa a sumir) e `sky.fadeTo` (onde já sumiu), frações da altura |
| Foto "normal" em vez de só clarear o escuro | `sky.blend: 'normal'` (padrão `'screen'`) |
| Texto alternativo e nome | `alt` e `name` |

Enquanto a foto não existir, o jogo mostra um **retrato provisório** com olhos desenhados exatamente em `eyes`, e
a janela "Sobre" avisa "Retrato provisório".

---

### 5.19 Partículas da bike

**Arquivo de configuração:** `PARTICLES` em `src/data/level.js`. **Lógica:** `src/world/particles.js`.

Enquanto a bike se move (arrastada ou no teclado), ela solta um rastro de "faíscas de papel" que encolhem e somem.

| Quero… | O que mudar |
|---|---|
| Desligar o efeito | `enabled: false` |
| Rastro mais denso / mais leve | `perMeter` (partículas por metro percorrido) |
| Partículas durarem mais | `life: [0.5, 1.2]` (segundos, mínimo e máximo) |
| Partículas maiores | `size: [0.22, 0.55]` (metros) |
| Outras cores | `colors: [PALETTE.lilac, …]` |
| Papel opaco em vez de brilho | `additive: false` |
| Só soltar quando a bike está rápida | aumente `minSpeed` (m/s) |
| Mudar o desenho (triângulo) | função `makeSparkTexture()` em `particles.js` |

Quem ativou "reduzir movimento" no sistema recebe menos partículas automaticamente.

---

### 5.20 SEO, favicon e prévia ao compartilhar

Tudo fica no `<head>` do `index.html`, em blocos comentados. Veja o passo a passo completo no
[README, seção 6.11 (favicon) e 6.15 (SEO)](../README.md#611-como-alterar-o-favicon).

Resumo:

- **Título/descrição** que o Google mostra: `<title>` e `<meta name="description">`.
- **Prévia no WhatsApp/LinkedIn:** tags `og:*` e `twitter:*` + a imagem `public/og-image.jpg` (1200×630).
  Troque a imagem mantendo o nome. Teste em https://www.opengraph.xyz.
- **Favicon:** troque `public/favicon.svg` e `public/apple-touch-icon.png` mantendo os nomes.
- **Endereço do site mudou?** Procure `https://marinamicas.github.io/portfolio/` em `index.html`,
  `public/robots.txt` e `public/sitemap.xml` e troque em todos.

---

### 5.21 Easter egg da bicicleta

A frase "A escolha da bicicleta não foi por acaso: amo andar de bike!" fica em
`TEXTS.bike` (`src/data/level.js`) e aparece:

- na janela **"Sobre a Marina"** (miniatura da foto e primeiro recorte), em destaque lilás;
- como **aviso** uma vez por visita, depois de 4 segundos pedalando. Para mudar o tempo ou
  desligar, veja `maybeTellBikeStory()` em `src/main.js` (`movingFor < 4`).

---

### 5.22 Vidas (árvores, onças e recortes)

**Configuração:** `LIVES` em `src/data/level.js`. **Regras:** função `hurt()` e `checkHazards()` em `src/main.js`.

```js
export const LIVES = {
  start: 6,                 // vidas ao começar (e o máximo)
  treeDamage: 1,            // perde ao bater numa árvore
  jaguarDamage: 1,          // perde ao encostar numa onça
  cutoutHeal: 1,            // ganha ao explodir um recorte (nunca passa de start)
  invulnerableSeconds: 1.6, // depois de perder vida, a bike pisca e fica imune por este tempo
}
```

- Os corações do cabeçalho são desenhados sozinhos a partir de `start` (`renderLives()` em `screens.js`).
- As vidas ficam salvas na aba (como o inventário). Recarregar a página com 0 vidas recomeça com 6.
- Texto da janela "Fim das vidas!": `TEXTS.livesOver`.
- Segurar ▲ contra uma árvore faz a bike bater de novo a cada `invulnerableSeconds` (perde outra vida).

---

### 5.23 Floresta, bichos e neve

| Quero… | Onde |
|---|---|
| Mais/menos árvores ou flores | `FOREST.trees` / `FOREST.flowers` (`level.js`). Menos = mais leve no celular. |
| Árvores mais longe/perto da rua | `FOREST.roadClearance` (metros do centro da rua; a rua tem 7 de largura). |
| Cores das copas | `FOREST.canopyColors` (verdes + roxos da marca). |
| Altura das árvores | `FOREST.treeHeight: [mín, máx]`. |
| Quantidade de borboletas, pássaros, coelhos | `CRITTERS.butterflies`, `birds`, `rabbits`. |
| Mudar/adicionar onças | `CRITTERS.jaguars`: cada uma anda de `from: [x, z]` até `to: [x, z]` e volta, a `speed` m/s. Copie uma linha para criar outra. |
| Raio de batida | `FOREST.hitRadius` (árvores) e `CRITTERS.jaguarHitRadius` (onças). |
| Neve mais/menos visível | `SNOW.opacity` (0 a 1), `SNOW.count`, `SNOW.size`, `SNOW.fallSpeed`. |
| Formato das peças | `src/world/forest.js` (árvores/flores), `critters.js` (bichos), `snow.js` (flocos). |

As árvores são sorteadas a cada carregamento, mas **nunca** nascem: na rua, no ponto de partida, perto de
placas, recortes, janelas do chão, prismas e no caminho das onças.

---

### 5.24 Botões de direção na tela, teclado e arrastar a bike

**Arquivos:** `src/ui/controls.js` (botões), `src/core/input.js` (teclado + botões), `index.html`
(bloco `.touch-controls`), `main.css` (bloco "Botões de direção").

- **Os botões e o teclado são o mesmo comando**: cada botão "aperta" uma tecla virtual. Por isso a
  precisão é idêntica. Para calibrar, mexa em `BIKE` no `level.js` (receita 5.13).
- **Dois botões ao mesmo tempo**: cada botão acompanha o seu próprio dedo (dá para virar e acelerar juntos).
- **Botão 🎮 "Botões"** no topo: mostra/oculta os botões. A escolha fica salva no navegador.
  - Botões visíveis → tocar/arrastar a bike não a move.
  - Botões ocultos → tocar/clicar na bike e arrastar faz ela pedalar até o ponto apontado.
- **Começar com os botões ocultos**: em `controls.js`, `const DEFAULT_VISIBLE = false`.
- **Tamanho dos botões**: `--pad-size: 64px` no `:root` do `main.css` (58 px no celular).
- **Teclado** (sempre ativo): W/↑ frente, S/↓ ré, A/← esquerda, D/→ direita, Shift turbo, + − 0 zoom.

---

### 5.25 Abertura (triângulo neon) e janela inicial de instruções

- **Abertura:** `src/world/intro.js`; ajustes em `INTRO` no `level.js` (tamanho do triângulo,
  tempo de desenho, tempo da bike subindo, cores do neon).
- **Janela inicial:** `src/ui/onboarding.js`. As instruções vêm de `buildInstructions()` em
  `src/ui/guide.js`, que monta o texto conforme o aparelho (celular x computador) e o modo
  (botões x arrastar). O mesmo texto aparece no botão **? Ajuda**.
- **Botão do currículo**: `CV_URL` em `onboarding.js` (padrão `./docs/curriculo-marina-micas.pdf`).

---

### 5.26 Música de fundo e créditos

- **Arquivo:** `public/som.mp3`. Para trocar a música, substitua o arquivo mantendo o nome
  (ou mude `AUDIO.file` no `level.js`).
- **Por que `.mp3` e não `.mpeg`:** o arquivo original era um MP3 com a extensão `.mpeg`. O GitHub Pages
  entrega `.mpeg` como vídeo e o Firefox não toca; com `.mp3` funciona em todos os navegadores.
- **Volume e crédito:** `AUDIO.volume` (0 a 1) e `AUDIO.credit` ("Daniel Micas Jardim da Silva").
  O padrão é `0.30` (som ambiente). Para mudar: `0.15` = quase sussurro; `0.50` = mais presente.
- **Tratamento do arquivo (som ambiente e menos ruído):** o `public/som.mp3` atual já passou pelo ffmpeg:
  ficou ~10 dB mais baixo que o original (de −8,3 para −18,3 LUFS), teve o sub-grave (abaixo de ~35 Hz) e os
  chiados de codificação (acima de ~12 kHz) suavizados, o silêncio do começo/fim cortado (a música repete sem
  "buraco") e ganhou título e autor nas informações do arquivo. Um "removedor de ruído" não foi aplicado de
  propósito: a música é densa e não tem chiado de fundo mensurável, e esse filtro deixaria o som "aquoso".
  O arquivo original continua no histórico do Git. **Se trocar a música**, a nova vai tocar no volume do arquivo
  novo: ajuste `AUDIO.volume` ou trate o arquivo com o ffmpeg.
- **Autoplay:** os navegadores só deixam tocar som depois do primeiro toque/clique do visitante.
  O jogo tenta tocar sozinho e, se o navegador bloquear, começa no primeiro gesto (ex.: "Começar a pedalar").
- O botão 🔊/🔇 no topo liga/desliga; a escolha fica salva. A música pausa quando a aba fica escondida.

---

### 5.27 Placas de fim de rota

**Arquivo:** `END_SIGNS` em `src/data/level.js`.

```js
{ route: 'Design', x: -30, z: -160, text: 'Toda forma bonita nasceu de alguém que parou para escutar…' },
```

- `route` aparece na faixa "FIM DA ROTA · DESIGN"; `text` é a frase poética.
- `x` é a rua; `z: -160` é logo antes do fim (as ruas terminam em -165).
- A placa tem colisão: a bike para nela. O desenho fica em `makeEndSignTexture()` (`src/utils/textures.js`).

---

### 5.28 Bike 3D (cores e formato)

**Arquivo:** `src/world/bike.js`.

- **Cores:** objeto `COLORS` no topo (quadro, pneus, raios, camiseta, cabelo, capacete…).
- **Tamanho das rodas:** `WHEEL_R`. **Peças:** função `buildModel()`.
- **Seta neon no chão** (mostra a direção): `buildDirectionMarker()`; cor `PALETTE.lilac`.
- O farol branco (frente) e a lanterna vermelha (trás) também deixam claro para onde a bike aponta.
- A imagem antiga `src/assets/cutouts/avatar/bike.png` não é mais usada (a bike agora é 3D).

---

## 6. Testando antes de publicar

Rode o projeto (`npm run dev`) e confira esta lista:

- [ ] Ao carregar: o triângulo neon é desenhado e a bike sai da terra; depois abre a janela "Como jogar".
- [ ] A janela "Como jogar" mostra instruções do aparelho certo e o botão "Ver o currículo agora" abre o PDF.
- [ ] Atropelar o primeiro recorte ("Marina Micas Jardim") abre a janela "Sobre"; ao fechar, ela fica presa no chão.
- [ ] Atropelar cada recorte: abre a janela, o contador do inventário aumenta 1, devolve 1 vida e depois aparece a janela no chão.
- [ ] Bater numa árvore ou encostar numa onça tira 1 vida (clarão vermelho); com 0 vidas aparece "Fim das vidas!".
- [ ] Botões ◀ ▶ ▲ ▼ ⚡ funcionam, inclusive dois ao mesmo tempo; as teclas W A S D acendem os botões equivalentes.
- [ ] Com os botões visíveis, arrastar a bike não a move; ocultando no 🎮, arrastar passa a funcionar.
- [ ] A câmera acompanha a bike o tempo todo.
- [ ] No fim de cada rua há uma placa "Fim da rota" com a frase.
- [ ] O botão de som liga/desliga a música e mostra "Daniel Micas Jardim da Silva".
- [ ] Rebobinar: cena verde, chuva de caracteres e volta rápida.
- [ ] O "Saiba mais" (janela e janela do chão) abre no visualizador em tela cheia, sem nova aba, e o inventário mostra "🔗 saiba mais visitado".
- [ ] Em cada rua, o recorte perto da bifurcação é o **mais recente** e o do fim da rua é o **mais antigo**; no "Saiba Mais", ← leva ao mais recente e → ao mais antigo.
- [ ] Um botão com vídeo (.mp4) ou áudio (.mp3) do site toca no visualizador, a música de fundo pausa enquanto toca e volta ao fechar; um botão com imagem (.jpg) mostra a imagem.
- [ ] Os contatos do topo (LinkedIn, GitHub, WhatsApp, currículo) abrem direto em nova aba e o e-mail abre o app de e-mail, sem aviso de saída.
- [ ] Rebobinar para a bifurcação e para o início: os recortes conquistados **continuam destruídos**.
- [ ] Apertar F5: os recortes conquistados continuam destruídos e o contador continua igual.
- [ ] Com recortes faltando, recarregar a página (F5) → aviso do navegador → "Cancelar/Ficar" → Game Over.
- [ ] Menu ⟲ Rebobinar → ↺ Resetar tudo → confirmação → "Sim, resetar tudo" → inventário volta a 0.
- [ ] "Manter o inventário" → volta ao início com tudo conquistado.
- [ ] "Resetar tudo" → contador volta a `0/…` e todos os recortes ficam de pé.
- [ ] Coletar tudo e recarregar a página → nenhum aviso aparece.
- [ ] O contador "Visitantes: … (desde 22/10/2026)" aparece no cabeçalho.
- [ ] Roda do mouse / pinça do trackpad aproxima e afasta a câmera sem dar zoom na página; duplo clique volta ao normal.
- [ ] Atropelar um recorte: câmera lenta, aproximação e tremida, e depois tudo volta ao normal.
- [ ] No modo celular do F12: cabeçalho em duas linhas, botões nas bordas, pinça dá zoom, toque duplo volta ao normal.
- [ ] Clicar 3 vezes seguidas no mapa abre o guia; "Não mostrar esta dica novamente" faz ele parar de aparecer.
- [ ] A miniatura da foto aparece no canto superior esquerdo e abre a janela "Sobre a Marina" com a frase da bike.
- [ ] A foto no céu está sutil e, com `?olhos` no endereço, a mira fica sobre os olhos em qualquer tamanho de tela.
- [ ] Arrastar a bike solta um rastro de partículas que encolhem e somem.
- [ ] **Buscar tags**: a janela abre, escolher uma etiqueta mostra os recortes que combinam e a contagem confere com a rua.
- [ ] **Traçar rota**: uma linha neon com setas aparece no chão até os recortes encontrados, e a barra da rota mostra `0/N recortes`.
- [ ] **Piloto automático**: a bike vai sozinha, explode todos os recortes da rota (e só eles), não perde vidas e qualquer tecla devolve o controle.
- [ ] **Saiba Mais**: depois da explosão, o botão na janela do chão abre a página completa (capa à esquerda, texto e tags à direita, links clicáveis); Esc ou "voltar" fecham e o jogo continua de onde parou.
- [ ] Abrir `…/#/saiba-mais/<id>` direto no endereço mostra a página do recorte.
- [ ] A rua das **Formações** tem 3 cartões e funciona igual (busca, rota, piloto e Saiba Mais). A página de cada formação mostra a **imagem do diploma** e o botão **"Diploma (PDF)"** (ou "Certificado (PDF)") abre o PDF.
- [ ] **Inventário → Emitir resumo**: abre a janela do resumo com a data/hora, a porcentagem e os recortes conquistados; **Copiar resumo**, **Baixar (.txt)** e **Imprimir / salvar PDF** funcionam e **← Inventário** volta à lista. Emitir de novo depois de conquistar mais um recorte mostra o número atualizado.
- [ ] A música toca em volume **baixo, de fundo** (não cobre a leitura) e sem chiados.
- [ ] O console (F12) não mostra erros em vermelho.

Depois, gere a versão final e teste:

```bash
npm run build     # cria a pasta dist/
npm run preview   # abre a versão final em http://localhost:4173
```

Se o `npm run build` mostrar erro, leia a mensagem: ela indica o arquivo e a linha do problema.

Rode também **`npm test`**: ele confere os arquivos de dados (17 UX/UI Design, 5 Desenvolvimento, 22 Diversos e 3 Formações, ids únicos, capas, links, PDFs dos diplomas e tags), o resumo do inventário (`tests/resumo.test.mjs`) e simula o piloto automático. Qualquer erro de digitação aparece ali com uma mensagem em português. No GitHub, a verificação **"Verificar build e jogo"** (aba Actions) roda tudo isso e ainda joga num navegador de verdade.

---

## 7. Publicando no GitHub Pages

O site é publicado automaticamente toda vez que você envia alterações para a branch `main`.

**Primeira vez:**

1. Crie um repositório vazio no GitHub.
2. No terminal, dentro da pasta do projeto:
   ```bash
   git add .
   git commit -m "Portfólio gamificado"
   git branch -M main
   git remote add origin https://github.com/SEU-USUARIO/NOME-DO-REPO.git
   git push -u origin main
   ```
3. No GitHub: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
4. Aguarde alguns minutos. O endereço fica `https://SEU-USUARIO.github.io/NOME-DO-REPO/`.

**Nas próximas alterações:**

```bash
git status                       # mostra os arquivos alterados
git add .                        # prepara todos para salvar
git commit -m "Atualiza textos das formações"   # descreva o que mudou
git push                         # envia e publica
```

Acompanhe a publicação na aba **Actions** do repositório. Um ✅ verde significa que deu certo;
um ❌ vermelho mostra o erro ao clicar nele.

**Caminho seguro (recomendado): branch + Pull Request.** Em vez de enviar direto para a `main`, envie para outra branch e abra um *Pull Request*. A aba **Actions** roda a **Verificar build e jogo** (build, `npm test` e o jogo no navegador) **sem publicar nada**. Só quando estiver ✅, clique em **Merge pull request**: aí o `deploy.yml` publica o site.

**Voltar atrás se algo der errado:** no VS Code, a aba **Controle do Código-Fonte** (ícone de ramificação
na lateral) mostra cada arquivo alterado; clique com o botão direito → **Descartar Alterações** para voltar
à última versão salva no Git.

---

## 8. Problemas comuns e soluções

| Problema | Causa provável | Solução |
|---|---|---|
| Tela preta / nada aparece | Erro de digitação no código | Abra o console (F12) e leia a mensagem em vermelho: ela mostra arquivo e linha. Normalmente é vírgula, aspas ou chave faltando. |
| `Unexpected token` no console | Vírgula, aspas ou `}` faltando | Confira a linha indicada e a linha anterior a ela. |
| A imagem do recorte não aparece | Nome ou pasta diferente do `image` | Confira letra por letra, inclusive a extensão (`.webp` x `.png`). |
| O contador mostra mais itens do que deveria | `id` repetido em `experiencias.js`/`formacoes.js` | Cada recorte precisa de um `id` diferente (o `npm test` acusa). |
| Já atropelei tudo, mas não aparece "Você zerou!" | Algum recorte está fora da rua ou inalcançável | Abra o inventário e veja qual está com "???". Confira o `x`/`z` dele. |
| Quero testar do zero, mas o progresso continua | O progresso fica salvo na aba | Botão ↺ Resetar, ou `sessionStorage.clear()` no console. |
| `npm` não é reconhecido | Node.js não instalado ou terminal aberto antes da instalação | Instale o Node e feche/abra o VS Code. |
| `npm run dev` diz que a porta está em uso | Outro servidor já está rodando | Feche o outro terminal (Ctrl + C) ou use o novo endereço que o Vite mostrar. |
| O site publicado está desatualizado | O deploy ainda está rodando ou falhou | Veja a aba **Actions** no GitHub. Atualize a página com Ctrl + F5. |

---

## 9. Glossário

| Termo | Significado |
|---|---|
| **Recorte / totem** | Cada imagem colecionável espalhada pelas ruas. |
| **Inventário** | Lista dos recortes já atropelados. |
| **Resumo do inventário** | Texto/janela gerado pelo botão "Emitir resumo" com o que já foi conquistado (copiar, baixar .txt, imprimir). |
| **HUD** | Elementos fixos na tela: contatos no topo, barra de progresso, botões embaixo. |
| **Modal / janela flutuante** | A janela branca que aparece no meio da tela. |
| **Janela presa no chão (pin)** | Versão pequena da janela que fica no lugar do recorte destruído. |
| **Toast** | Aviso roxo rápido que aparece embaixo e some sozinho. |
| **sessionStorage** | Memória do navegador que dura enquanto a aba estiver aberta. |
| **id** | Nome único de cada recorte, usado pelo inventário. |
| **x / z** | Coordenadas no chão: `x` é esquerda/direita, `z` é frente/trás (negativo = mais longe do início). |
| **Partículas** | Faíscas de papel que a bike solta ao se mover (configuração em `PARTICLES`). |
| **Âncora dos olhos** | Ponto da tela onde os olhos da foto de perfil ficam sempre (`PROFILE.anchor`). |
| **SEO** | Ajustes para o site aparecer bem no Google e nas prévias de compartilhamento. |
| **Favicon** | Ícone da aba do navegador (`public/favicon.svg`). |
| **Build** | Versão final otimizada do site, gerada na pasta `dist/`. |
| **Deploy** | Publicar o site na internet. |
| **Commit** | Um "ponto de salvamento" no histórico do Git. |
