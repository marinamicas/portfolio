# Marina Micas Jardim — Portfólio gamificado

[![License: CC BY-NC-SA 4.0](https://img.shields.io/badge/License-CC%20BY--NC--SA%204.0-lightgrey.svg)](https://creativecommons.org/licenses/by-nc-sa/4.0/)

Portfólio 3D em **Three.js + cannon-es (física) + GSAP (câmera e tempo)**, empacotado com **Vite** e publicado como site estático no **GitHub Pages**: <https://marinamicas.github.io/portfolio/>

O visitante pedala uma bicicleta de papel por um mundo de colagem digital, atropela os recortes da trajetória da Marina (que se desfazem em pedaços de papel), lê tudo sobre cada um na página **"Saiba Mais"** e acompanha o próprio progresso até "zerar". Quem prefere ir direto ao assunto usa a **busca por tags**: o jogo traça o caminho até os recortes escolhidos e o **piloto automático** leva a bike até eles.

### Novidades desta versão (06/12/2026, tarde)

- **Novo recorte em Desenvolvimento:** *Agentes de IA • MS Learn* (06/12/26), tutor em PWA para o Programa Agent.IA da Unicarioca. A rua passa a ter **16** recortes e o jogo, **59**.
- **Holograma Naves do Conhecimento:** saiu o botão "Comandos para impressão (PDF)" (o recorte e o Pitch continuam).
- **Currículo em PDF atualizado** em todos os botões de download.
- **Nova licença:** o projeto passa a usar a **Creative Commons Atribuição-NãoComercial-CompartilhaIgual 4.0 Internacional (CC BY-NC-SA 4.0)**, no lugar da MIT. Veja a [seção 10](#10-licença).

### Versão de 06/12/2026 (manhã)

- **Oito novos recortes na rua Desenvolvimento** (agora com **15**; o jogo tem **58**): *Literadados*, *Jogo de RPG: Protocolo Produção*, *Modo Ave*, *Canivete Brasileiro*, *Jogo de RPG: mundo exploratório da Linguagem de Programas*, *Diário de Saúde*, *Arte & Tecnologia* e *Agente Inteligente através de ChatBot de documentos PDF*, cada um na posição da sua data.
- **Links que não abrem dentro do jogo** (LinkedIn, GitHub, Instagram…) agora abrem **direto em nova guia**, sem precisar copiar o endereço. O jogo continua aberto na guia original.
- **Nova janela "Buscar tags"** (celular e computador): só a caixa de busca, com as etiquetas aparecendo logo abaixo enquanto você digita, o link **Ver todas as tags** para a lista completa e um ícone **"i"** explicando Piloto automático e Traçar rota.
- **Currículo em PDF atualizado** com os novos projetos.

### Versão anterior (04/12/2026)

- **Dois novos recortes na rua Desenvolvimento:** *Holograma Naves do Conhecimento* (trabalho final da EBAT, polo Rio, em parceria com Iara Bartalini, com o Pitch em PDF) e *O Entrelaçamento Quântico* (projeto autoral que reúne os trabalhos da formação em Arte e Tecnologia na EBAT). A rua passa de 5 para **7 recortes** e o jogo, de 48 para **50**.
- **Menu do topo recolhível também no computador:** o botão **Menu** recolhe e expande os botões de ação; recolhido, fica só ele na tela. A escolha fica guardada para a próxima visita.
- **Ícone da busca por tags redesenhado** no mesmo tamanho (40 × 40 px), traço e sombra dos outros ícones do topo.
- **Contador de visitantes reiniciado** em 04/12/2026 (a contagem anterior, desde 22/10/2026, continua guardada no serviço, só deixou de ser exibida).

> 📘 **Vai editar o site?** Vá direto ao [passo a passo de manutenção](#6-guia-de-manutenção-passo-a-passo) (adicionar, editar e remover Experiências, Formações, capas e tags). O [Manual de atualização](docs/MANUAL-DE-ATUALIZACAO.md) tem receitas extras para quem está começando a programar.

## Sumário

1. [Apresentação, propósito e contexto](#1-apresentação-propósito-e-contexto)
2. [Visão geral: como o portfólio gamificado funciona](#2-visão-geral-como-o-portfólio-gamificado-funciona)
   - 2.9 [Recortes e experiências apresentados](#29-recortes-e-experiências-apresentados)
   - 2.10 [Recursos de UX/UI e decisões de design](#210-recursos-de-uxui-e-decisões-de-design)
3. [Como jogar](#3-como-jogar)
   - 3.1 [Botões do topo e menu recolhível](#31-botões-do-topo-e-menu-recolhível)
4. [Tecnologias](#4-tecnologias)
5. [Rodando localmente e testes](#5-rodando-localmente-e-testes)
6. [Guia de manutenção (passo a passo)](#6-guia-de-manutenção-passo-a-passo)
   - 6.1 [Mapa dos arquivos: onde fica cada coisa](#61-mapa-dos-arquivos-onde-fica-cada-coisa)
   - 6.2 [Adicionar uma Experiência](#62-adicionar-uma-experiência)
   - 6.3 [Editar uma Experiência](#63-editar-uma-experiência)
   - 6.4 [Remover uma Experiência](#64-remover-uma-experiência)
   - 6.5 [Imagens de capa](#65-imagens-de-capa)
   - 6.6 [Formações: adicionar, editar e remover](#66-formações-adicionar-editar-e-remover)
   - 6.7 [Tags (etiquetas) e grupos da busca](#67-tags-etiquetas-e-grupos-da-busca)
   - 6.8 [Ruas, espaçamento e tamanho dos cartões](#68-ruas-espaçamento-e-tamanho-dos-cartões)
   - 6.9 [Piloto automático: ajustes](#69-piloto-automático-ajustes)
   - 6.10 [Como conferir se deu certo](#610-como-conferir-se-deu-certo)
   - 6.11 [Como alterar o favicon](#611-como-alterar-o-favicon)
   - 6.12 [Placas, ruas, limites e zonas de câmera](#612-placas-ruas-limites-e-zonas-de-câmera)
   - 6.13 [Como alterar imagens e ativos (foto de perfil, prévia, ícones, currículo)](#613-como-alterar-imagens-e-ativos)
   - 6.14 [Como ajustar parâmetros do jogo](#614-como-ajustar-parâmetros-do-jogo)
   - 6.15 [Como manter o SEO](#615-como-manter-o-seo)
   - 6.16 [Textos e o easter egg da bicicleta](#616-textos-e-o-easter-egg-da-bicicleta)
7. [Publicando no GitHub Pages e verificação automática](#7-publicando-no-github-pages-e-verificação-automática)
8. [Arquitetura do código](#8-arquitetura-do-código)
9. [Regras de jogo implementadas](#9-regras-de-jogo-implementadas)
10. [Licença](#10-licença)

---

## 1. Apresentação, propósito e contexto

**Propósito.** Em vez de um currículo em lista, o portfólio transforma a trajetória profissional da Marina num jogo: cada experiência, projeto e formação é um **recorte de papel** à beira de uma estrada. Quem visita descobre a trajetória pedalando, no próprio ritmo, e quem tem pressa (por exemplo, recrutadores) encontra tudo pela **busca por tags**, pelo **inventário**, pelo **resumo** ou pelo botão **"Ver o currículo agora"**. O próprio site é uma demonstração prática de UX/UI, front-end e uso de IA no desenvolvimento.

Este portfólio foi idealizado, dirigido e construído por **Marina Micas Jardim**, UX/UI Designer com formação em informática e em transição para o universo de dados.

O desenvolvimento foi **acelerado para apenas 2 dias** (20 e 21 de outubro de 2026) com o apoio do **Claude Code**, o assistente de programação da Anthropic. Isso foi viabilizado pelo **crédito promocional de US$ 70** conquistado por Marina no **hackathon do Claude Impact Lab Rio de Janeiro 2026**.

**Autoria criativa.** A inteligência artificial foi a ferramenta, não a autora. Todo o direcionamento do projeto foi da desenvolvedora:

- **Conceito e narrativa:** a metáfora da bicicleta pedalando por uma colagem de papel, as ruas de Experiências e Formações, o inventário, o rebobinar, o Game Over ao tentar sair, o contador de visitantes e o easter egg da bike ("é o meu veículo predileto e amo andar de bike!").
- **Arquitetura:** a separação em módulos (`data/` para conteúdo, `core/` para motor, `world/` para o 3D, `ui/` para janelas), a escolha de Three.js + cannon-es + GSAP + Vite e a publicação estática no GitHub Pages.
- **Engenharia de prompts:** cada funcionalidade foi especificada, iterada e revisada por Marina, do comportamento dos gestos no celular até as regras de SEO.
- **Ajustes finos diretos no código:** textos, coordenadas, cores, sensibilidades e correções feitas à mão, sem intermediários.

Por isso o código inteiro é comentado em português, de forma didática: a ideia é que o projeto continue evoluindo **com ou sem IA**.


---

## 2. Visão geral: como o portfólio gamificado funciona

### 2.1 O mapa

O jogo é um mapa 3D com uma rua de entrada e, depois da bifurcação, **quatro ruas**. Cada rua é um **grupo de recortes** (cartões de papel de pé na beira da estrada) e termina numa placa com uma frase poética:

| Rua | Recortes | De onde vêm os dados |
|---|---|---|
| Entrada | 1 ("Marina Micas Jardim", com a foto de perfil) | `src/data/level.js` |
| **UX/UI Design** | **17** | `src/data/experiencias.js` (`group: 'design'`) |
| **Desenvolvimento** | **16** | `src/data/experiencias.js` (`group: 'desenvolvimento'`) |
| **Diversos** | **22** | `src/data/experiencias.js` (`group: 'diversos'`) |
| **Formações** | **3** | `src/data/formacoes.js` |

As três ruas de Experiências têm **exatamente** a quantidade de recortes de cada categoria (17 + 16 + 22 = 55), e o teste automático (`npm test`) falha se alguém mudar isso sem querer. Dentro de cada rua os recortes ficam em **ordem cronológica decrescente** (do mais recente ao mais antigo): o **mais recente** fica perto da bifurcação e o **mais antigo** no fim da rua. Quem decide é o campo `sort` (AAAA-MM-DD) de cada recorte, e a mesma ordem vale no **inventário**, no **resumo**, na **lista da busca por tags** (que mistura as ruas e ordena tudo por data) e nos botões **← / →** do "Saiba Mais". O `npm test` confere a ordem e que cada `sort` bate com a data escrita no cartão.

Todo o conteúdo vem do PDF/PPTX **"Minhas experiências"**: cada slide virou um recorte (título, data, texto, links, capa e tags). O jogo **não usa imagens prontas dos cartões**: o cartão 3D de cada recorte é **desenhado por código** (canvas), no mesmo visual do cartão de perfil, com a capa do slide, título, data e etiquetas.

### 2.2 Atropelar um recorte

1. A bike precisa estar em movimento para atropelar (velocidade mínima em `HIT_SPEED`, `src/world/totems.js`).
2. O cartão **explode em pedaços de papel**, entra no **inventário**, devolve **1 vida** e abre uma janela com o resumo.
3. Uma versão pequena da janela fica **presa no chão**, ao lado de onde o cartão estava, com o botão **"Saiba Mais"**.
4. O botão **"Saiba Mais"** (na janela presa no chão, na janela do recorte, no inventário e na busca) abre a **página completa** do recorte.

### 2.3 Página "Saiba Mais"

Depois que o recorte explode, o **"Saiba Mais"** abre uma página em tela cheia **montada em código a partir dos dados**, com **todas as informações do slide**:

- a **capa** (a imagem da esquerda do slide) e, ao lado, o texto;
- título, data, instituição e categoria;
- **todas as tags** (clicar numa tag abre a busca já com ela marcada);
- **todo o texto**, com os links clicáveis, e os botões de link do slide. Eles abrem no visualizador em tela cheia: sites e PDFs, e também **vídeo (.mp4), áudio (.mp3) e imagem (.jpg) guardados no próprio site**, que tocam num player do jogo (enquanto um vídeo ou áudio toca, a música de fundo pausa e volta ao fechar). Veja [6.13](#613-como-alterar-imagens-e-ativos);
- atalhos **"Veja também"** (experiências relacionadas) e, na mesma rua, **← mais recente** / **mais antigo →** (a rua vai do mais recente ao mais antigo).

Cada página tem **endereço próprio**: `https://marinamicas.github.io/portfolio/#/saiba-mais/<id-do-recorte>`. O botão **"Copiar link"** copia esse endereço; quem o abre cai direto na página. **Esc** ou o botão "voltar" do navegador/celular fecham e devolvem ao jogo. Como a página é gerada dos dados, **editar um recorte nos arquivos de dados atualiza a página dele sozinho**.

### 2.4 Busca por tags e rota no mapa

O botão **"Buscar tags"** (topo) abre uma janela com todas as etiquetas dos recortes, organizadas em grupos (Categoria, Tipo de experiência, Assunto, Design e UX, Ferramentas, Organizações, Ano):

- a janela começa **enxuta**: só a caixa de busca. Conforme você digita, as etiquetas que combinam aparecem **logo abaixo** (as mais usadas primeiro), sem se importar com acentos e maiúsculas;
- o link **Ver todas as tags** abre a lista completa por grupos; cada grupo abre e fecha tocando no nome (começa aberto só "Categoria") e mostra quantas etiquetas dele estão escolhidas;
- depois da primeira escolha aparecem as etiquetas escolhidas (com × para tirar), o resumo e a lista de recortes; o modo "Qualquer uma"/"Todas juntas" só aparece com 2 ou mais etiquetas;
- **Piloto automático** e **Traçar rota** têm um ícone **"i"**: passe o mouse, foque pelo teclado, toque ou mantenha pressionado para ver o que cada botão faz;
- escolha uma ou mais etiquetas; a lista mostra na hora **quais recortes combinam**, em **ordem cronológica decrescente** (do mais recente ao mais antigo, misturando as ruas);
- o modo **"Qualquer uma"** (OU) junta os recortes que têm pelo menos uma etiqueta; **"Todas juntas"** (E) só os que têm todas;
- **"Traçar rota"** desenha no chão uma **linha neon com setas** até os recortes encontrados (só os que ainda estão de pé) e marca cada um com um marcador; o caminho segue as ruas do mapa;
- **"Piloto automático"** faz o mesmo e liga a direção automática.

Enquanto há uma rota, uma barra no topo mostra o andamento (`2/5 recortes`) e os botões **▶ Piloto automático**, **■ Parar** e **✕ Apagar rota**.

### 2.5 Piloto automático

O piloto automático **dirige a bike sozinho pela rota** e **explode todos os recortes ligados às tags escolhidas, e só eles**:

- ele calcula a rota sobre as ruas do mapa (entrada → bifurcação → cada rua) e a refaz se necessário;
- **contorna** os recortes que não foram escolhidos (não os atropela) e faz **retorno em "U"** no fim de uma rua para ir à seguinte;
- reduz a velocidade nas curvas e nas esquinas, e **não se machuca**: onças e árvores não tiram vidas dele;
- explode cada alvo com um tremor leve de câmera (sem câmera lenta nem janela que pare a viagem). A janela "Saiba Mais" de cada recorte fica disponível no chão e na lista da busca;
- **qualquer tecla, botão de direção ou arraste da bike devolve o controle** para você na hora; a rota continua desenhada e o botão **▶** retoma de onde parou;
- **pausa sozinho** enquanto uma janela ou página está aberta (e continua quando ela fecha) e **é cancelado** ao rebobinar, resetar ou viajar pelo inventário.

Os números (velocidade de cruzeiro, raio das esquinas, desvio…) ficam em `AUTOPILOT` (`src/data/level.js`) — veja [6.9](#69-piloto-automático-ajustes).

### 2.6 Formações

A rua das **Formações** funciona igual à das Experiências: três cartões, do mais recente ao mais antigo (pós-graduação da PUC Minas, 2022; FEUC, 2012; e FAETERJ-Rio, 2009), cada um com o **"Saiba Mais"**, as tags e a participação na busca e no piloto automático. Os textos, as datas, as tags e os botões vêm do arquivo **"Minhas experiências | Formações – Marina Micas"** (`.pptx`, um slide por formação) e a **capa** de cada cartão é a imagem do diploma que está no slide.

O **PDF do diploma** de cada curso fica em `public/docs/diplomas/` e é ligado ao curso pelo botão **"Diploma (PDF)"** (na PUC Minas, **"Certificado (PDF)"**) da página "Saiba Mais". No computador o PDF abre no visualizador em tela cheia; no celular aparecem os botões "Abrir PDF" e "Baixar". O `npm test` confere que toda formação tem o PDF ligado e que o arquivo existe. Para adicionar ou trocar, veja [6.6](#66-formações-adicionar-editar-e-remover).

> 🔒 **Privacidade:** os PDFs dos diplomas ficam **públicos** no site (qualquer pessoa com o endereço baixa). Eles trazem dados pessoais impressos (RG, data de nascimento, filiação). Se preferir, substitua por uma versão com esses dados cobertos, mantendo o mesmo nome de arquivo.

### 2.7 Resumo do inventário ("Emitir resumo")

Na janela do **Inventário** (e na janela **"Você zerou!"**) o botão **"Emitir resumo"** gera, **na hora**, um resumo de tudo o que a pessoa já conquistou. Cada clique monta um resumo novo, com a data e a hora da emissão, então ele sempre reflete o inventário daquele momento:

- frase de abertura e **barra de progresso** ("Você conquistou 12 de 59 recortes (25%) da trajetória de Marina Micas Jardim — de 2009 a 2022");
- **números em destaque:** recortes conquistados, páginas "Saiba Mais" visitadas e o período coberto;
- **assuntos mais frequentes** entre os recortes conquistados (clicar num assunto abre a busca por tags com ele marcado);
- **uma seção por rua**, com cada recorte conquistado, do mais recente ao mais antigo (título, data, instituição, resumo curto e atalho para o "Saiba Mais"). Dos recortes que **ainda não foram** conquistados aparece só a quantidade que falta: o resumo não entrega "spoiler".

A janela tem quatro saídas: **Copiar resumo** (texto simples), **Baixar (.txt)**, **Imprimir / salvar PDF** (imprime só o resumo; no diálogo de impressão, "Salvar como PDF") e **← Inventário**. Quem monta os números e o texto é `src/utils/resumo.js` (sem 3D nem tela, testado em `tests/resumo.test.mjs`); a janela fica em `src/ui/resumo.js` e o visual, incluindo o `@media print`, no bloco "Resumo do inventário" de `src/styles/main.css`.

### 2.8 Desempenho

Cada cartão 3D é uma textura desenhada em canvas, e são 59 recortes. Para o jogo ficar leve (inclusive em celulares), o desenho do cartão é **preguiçoso**: só os cartões **perto da bike** (até ~100 m) têm textura; os distantes são liberados da memória e recriados quando você se aproxima.

### 2.9 Recortes e experiências apresentados

O jogo tem **59 recortes**: o cartão de apresentação ("Marina Micas Jardim", na entrada), **55 Experiências** em três ruas e **3 Formações**. Cada linha abaixo leva direto à página "Saiba Mais" do recorte. A ordem é a do jogo: do mais recente (perto da bifurcação) ao mais antigo (no fim da rua).

**Desenvolvimento** (16)

| Data | Recorte | Etiquetas principais |
|---|---|---|
| 19/12/26 | [Holograma Naves do Conhecimento](https://marinamicas.github.io/portfolio/#/saiba-mais/dev-holograma-naves-do-conhecimento) | Holograma, Comandos de voz, Naves do Conhecimento |
| 06/12/26 | [Agentes de IA • MS Learn](https://marinamicas.github.io/portfolio/#/saiba-mais/dev-agentes-de-ia-ms-learn) | Agentes de IA, IA, Educação |
| 05/12/26 | [Literadados](https://marinamicas.github.io/portfolio/#/saiba-mais/dev-literadados) | PWA, Mobile-first, Off-line |
| 05/12/26 | [Jogo de RPG: Protocolo Produção](https://marinamicas.github.io/portfolio/#/saiba-mais/dev-rpg-protocolo-producao) | Games, RPG, Game educativo |
| 04 e 05/12/26 | [Modo Ave](https://marinamicas.github.io/portfolio/#/saiba-mais/dev-modo-ave) | PWA, Mobile-first, Off-line |
| 04 e 05/12/26 | [Canivete Brasileiro](https://marinamicas.github.io/portfolio/#/saiba-mais/dev-canivete-brasileiro) | PWA, Mobile-first, Off-line |
| 04 e 05/12/26 | [Jogo de RPG: mundo exploratório da Linguagem de Programas](https://marinamicas.github.io/portfolio/#/saiba-mais/dev-rpg-linguagem-de-programas) | PWA, Off-line, Games |
| 02 a 05/12/26 | [Diário de Saúde](https://marinamicas.github.io/portfolio/#/saiba-mais/dev-diario-de-saude) | Saúde, PWA, Responsivo |
| 02 a 05/12/26 | [Arte & Tecnologia](https://marinamicas.github.io/portfolio/#/saiba-mais/dev-arte-e-tecnologia) | Arte, EBAT, Web design |
| 04/12/26 | [O Entrelaçamento Quântico](https://marinamicas.github.io/portfolio/#/saiba-mais/dev-entrelacamento-quantico) | Arte, Inovação, EBAT |
| 20/10/26 | [Meu portfólio gamificado](https://marinamicas.github.io/portfolio/#/saiba-mais/dev-portfolio-gamificado) | Games, Three.js, Vite |
| 08/02/26 | [Projeto voluntário 1: Site no GitHub Pages](https://marinamicas.github.io/portfolio/#/saiba-mais/dev-site-dra-rosana-pontremolez) | Voluntário, Front-end, HTML/CSS |
| 26/01/26 | [Agente Inteligente através de ChatBot de documentos PDF](https://marinamicas.github.io/portfolio/#/saiba-mais/dev-agente-inteligente-chatbot-pdf) | Agentes de IA, IA, Chatbot |
| 15/11/25 | [Projeto voluntário 2: Site no GitHub Pages](https://marinamicas.github.io/portfolio/#/saiba-mais/dev-site-michele-tavares) | Voluntário, Front-end, HTML/CSS |
| 26/05/22 | [Rede Neural com predições de volume útil do reservatório de Funil (RJ) baseado em variáveis climáticas](https://marinamicas.github.io/portfolio/#/saiba-mais/dev-redes-neurais-ffnn) | IA, Dados, Sustentabilidade |
| 25/08/18 | [Meu site é acessível?](https://marinamicas.github.io/portfolio/#/saiba-mais/dev-meu-site-e-acessivel) | Palestra, Docência, Evento |

**UX/UI Design** (17)

| Data | Recorte | Etiquetas principais |
|---|---|---|
| 30/07/25 | [Meu portfólio](https://marinamicas.github.io/portfolio/#/saiba-mais/ux-meu-portfolio) | Figma, Front-end, HTML/CSS |
| 30/07/25 | [Eu Pixar pela IA](https://marinamicas.github.io/portfolio/#/saiba-mais/ux-eu-pixar-pela-ia) | IA generativa, ChatGPT, Ilustração |
| 21/07/25 | [Meu design system](https://marinamicas.github.io/portfolio/#/saiba-mais/ux-meu-design-system) | Design System, Figma, HTML/CSS |
| 07/25 | [Design em meus currículos em três modelos](https://marinamicas.github.io/portfolio/#/saiba-mais/ux-curriculos-em-tres-modelos) | Currículo, Design gráfico, Carreira |
| 05/25 | [Eu em pixar num vídeo](https://marinamicas.github.io/portfolio/#/saiba-mais/ux-eu-em-pixar-num-video) | IA generativa, ChatGPT, Hedra |
| 07/24 | [Minha marca: Marina Micas](https://marinamicas.github.io/portfolio/#/saiba-mais/ux-minha-marca) | Branding, Inkscape, Acessibilidade |
| 16/01/24 | [Como estruturar uma equipe de UX/UI design?](https://marinamicas.github.io/portfolio/#/saiba-mais/ux-equipe-ux-ui-design) | UX Research, Gestão, Estrutura de equipe |
| 19/12/23 | [Bootcampinho de UI/UX Design](https://marinamicas.github.io/portfolio/#/saiba-mais/ux-bootcampinho-entre-aspas) | Curso, UX Research, Processos de design |
| 18/12/23 | [Triplo Brilho](https://marinamicas.github.io/portfolio/#/saiba-mais/ux-triplo-brilho) | UX Research, Front-end, Figma |
| 2023 | [Título de colaboradora top na Nasajon](https://marinamicas.github.io/portfolio/#/saiba-mais/ux-colaboradora-top-nasajon) | Reconhecimento, Carreira, Nasajon |
| 28/02/23 | [UX do sistema Meu RH na Nasajon](https://marinamicas.github.io/portfolio/#/saiba-mais/ux-meu-rh-nasajon) | UX Research, Nasajon, Mapa de empatia |
| 12/07/22 | [UX da nomenclatura de classes CSS (Cascading Style Sheet)](https://marinamicas.github.io/portfolio/#/saiba-mais/ux-nomenclatura-css) | Front-end, HTML/CSS, Usabilidade |
| 12/05/22 | [UX do sistema Ponto na Nasajon](https://marinamicas.github.io/portfolio/#/saiba-mais/ux-ponto-nasajon) | UX Research, Usabilidade, Nasajon |
| 2022 | [Desenhos digitais e manuais](https://marinamicas.github.io/portfolio/#/saiba-mais/ux-desenhos-digitais-e-manuais) | Ilustração, Branding, Figma |
| 23/08/19 | [A criação dos Jogos](https://marinamicas.github.io/portfolio/#/saiba-mais/ux-a-criacao-dos-jogos) | Evento, Games, Arte |
| 27/10/11 | [Criação de Banner Interativo com Flash](https://marinamicas.github.io/portfolio/#/saiba-mais/ux-banner-interativo-flash) | Minicurso, Docência, Flash |
| 27/10/11 | [Animações com Flash para a criação de pré-home](https://marinamicas.github.io/portfolio/#/saiba-mais/ux-pre-home-flash) | Minicurso, Docência, Flash |

**Diversos** (22)

| Data | Recorte | Etiquetas principais |
|---|---|---|
| 14/11/26 | [Programa IA para Elas](https://marinamicas.github.io/portfolio/#/saiba-mais/div-ia-para-elas) | Docência, IA, Agentes de IA |
| 11 a 13/11/26 | [FISWEEK 2026](https://marinamicas.github.io/portfolio/#/saiba-mais/div-fisweek-2026) | Evento, Saúde, Inovação |
| 23 e 24/09/26 | [Health Tech Summit Rio](https://marinamicas.github.io/portfolio/#/saiba-mais/div-health-tech-summit-rio) | Evento, Saúde, Impressão 3D |
| 14/08/26 | [Festival da Ciência Viva Zona Oeste](https://marinamicas.github.io/portfolio/#/saiba-mais/div-festival-ciencia-viva-zona-oeste) | Evento, Educação, Impressão 3D |
| 04 a 07/08/26 | [Rio Innovation Week (RIW) - 6ª Edição](https://marinamicas.github.io/portfolio/#/saiba-mais/div-rio-innovation-week) | Evento, Inovação, IA |
| 30/07/26 | [78ª Reunião Anual da Sociedade Brasileira para o Progresso da Ciência (SBPC)](https://marinamicas.github.io/portfolio/#/saiba-mais/div-sbpc-78-reuniao-anual) | Evento, Congresso, Inovação |
| 27/06/26 | [Agente Nicole: agente de inteligência artificial das Naves do Conhecimento](https://marinamicas.github.io/portfolio/#/saiba-mais/div-agente-nicole) | Mentoria, IA, Agentes de IA |
| 09 a 11/06/26 | [Web Summit 2026](https://marinamicas.github.io/portfolio/#/saiba-mais/div-web-summit-rio-2026) | Evento, Dados, Inovação |
| 31/05/26 | [Rio2C](https://marinamicas.github.io/portfolio/#/saiba-mais/div-rio2c) | Evento, Indústria criativa, 2026 |
| 30/05/26 | [Treinamento Comunicação 360° – Nível Gigantes das Vendas](https://marinamicas.github.io/portfolio/#/saiba-mais/div-comunicacao-360) | Curso, Comunicação, Oratória |
| 24/05/26 | [Claude Impact Lab Rio de Janeiro](https://marinamicas.github.io/portfolio/#/saiba-mais/div-claude-impact-lab-rio) | Hackathon, Reconhecimento, Claude |
| 06/05/26 | [Seminário de Inteligência Artificial em Gestão Pública - Benchmarking Global](https://marinamicas.github.io/portfolio/#/saiba-mais/div-seminario-ia-gestao-publica) | Evento, IA, Setor público |
| 27/04/26 | [Seminário de IA de Fronteira e Educação 2026](https://marinamicas.github.io/portfolio/#/saiba-mais/div-seminario-ia-fronteira-educacao) | Evento, IA, Educação |
| 25 e 26/11/25 | [Seminário INOVA IA 2025](https://marinamicas.github.io/portfolio/#/saiba-mais/div-seminario-inova-ia-2025) | Evento, IA, Pesquisa científica |
| 22/10/25 | [Design Generativo - Inteligência Artificial na Construção de Conteúdo Visuais](https://marinamicas.github.io/portfolio/#/saiba-mais/div-design-generativo) | Palestra, Docência, IA |
| 10 a 12/10/25 | [1º lugar no Hackathon de IA da COPPE/UFRJ na saúde pública](https://marinamicas.github.io/portfolio/#/saiba-mais/div-hackathon-ia-coppe-ufrj) | Hackathon, Reconhecimento, IA |
| 23/05/25 | [E-book: Tulipas no milharal 🌷🌾](https://marinamicas.github.io/portfolio/#/saiba-mais/div-ebook-tulipas-no-milharal) | E-book, IA, IA generativa |
| 12/05/25 | [Oficina de Engenharia de Prompt de IA na prática](https://marinamicas.github.io/portfolio/#/saiba-mais/div-oficina-engenharia-de-prompt) | Oficina, Docência, IA |
| 31/07/24 | [Letras para musicar](https://marinamicas.github.io/portfolio/#/saiba-mais/div-letras-para-musicar) | Música, IA generativa, Udio |
| 05/11/18 | [Utilizando Ícones Inteligentes para Estabelecer Estratégias na Aprendizagem](https://marinamicas.github.io/portfolio/#/saiba-mais/div-icones-inteligentes) | Congresso, Artigo científico, Educação |
| 29/10 a 01/11/18 | [Protótipo Analógico para a criação do Jogo das Diagonais à Aprendizagem Metacognitiva com Arquitetura de Game Inteligente](https://marinamicas.github.io/portfolio/#/saiba-mais/div-jogo-das-diagonais) | Congresso, Artigo científico, Games |
| 27/02/09 | [Carta de recomendação da ANP](https://marinamicas.github.io/portfolio/#/saiba-mais/div-carta-de-recomendacao-anp) | Reconhecimento, Carreira, Setor público |

**Formações** (3)

| Data | Recorte | Etiquetas principais |
|---|---|---|
| 2020 – 2022 | [Pós-graduação em Inteligência Artificial e Aprendizagem de Máquina](https://marinamicas.github.io/portfolio/#/saiba-mais/edu-puc-minas-ia-e-aprendizagem-de-maquina) | IA, Machine Learning, Dados |
| 2011 – 2012 | [Licenciatura em Computação](https://marinamicas.github.io/portfolio/#/saiba-mais/edu-feuc-licenciatura-em-computacao) | Computação, Licenciatura, Educação |
| 2003 – 2009 | [Tecnólogo em Sistemas de Informação](https://marinamicas.github.io/portfolio/#/saiba-mais/edu-faeterj-sistemas-de-informacao) | Sistemas de Informação, Informática, Análise de sistemas |

Dois recortes da rua Desenvolvimento em detalhe:

- **Holograma Naves do Conhecimento** (19/12/26): projeto desenvolvido em parceria com Iara Bartalini, com apoio da IA Claude, como trabalho final da Escola Brasileira de Arte e Tecnologia (EBAT), polo Rio de Janeiro. Iara iniciou a programação e escolheu a trilha sonora; Marina idealizou o projeto, criou os vídeos no Google Earth e deu continuidade ao código. Usa tecnologias de código aberto: Vosk (modelo vosk-model-small-pt-0.3), Silero VAD, ONNX Runtime Web e Three.js. Botões: Site oficial, LinkedIn e **Pitch (PDF)**, guardado em `public/docs/experiencias/`.
- **O Entrelaçamento Quântico** (04/12/26): projeto autoral que reúne os trabalhos desenvolvidos durante a formação em Arte e Tecnologia na EBAT, com experimentações em Inteligência Artificial, Computação Criativa, Vibe Coding, programação, animação, gamificação e experiências interativas. Botões: Site oficial e LinkedIn.

### 2.10 Recursos de UX/UI e decisões de design

- **Identidade de colagem:** paleta preto, roxo e branco, botões e janelas com recorte de papel levemente inclinado (`clip-path`) e cartões 3D desenhados por código no mesmo estilo, a partir dos dados.
- **Ícones consistentes:** todos os ícones do topo são PNG de 40 × 40 px com o mesmo traço roxo, preenchimento claro e sombra (`src/assets/ui/icons/`). O ícone da busca por tags (`tag.png`) foi redesenhado nesse padrão.
- **Menu recolhível:** no computador começa aberto e, recolhido, deixa só o botão **Menu** (e a barra da rota, se houver); a escolha é lembrada no `localStorage`. No celular começa recolhido, mostrando só Menu, Inventário e Buscar tags. Veja [3.1](#31-botões-do-topo-e-menu-recolhível).
- **Cabeçalho sólido:** o canvas do jogo começa abaixo dele, então contatos, progresso, vidas e contador nunca ficam cobertos.
- **Avisos que não atrapalham:** o aviso roxo (toast) aparece no alto da área do jogo, longe da bike e dos botões de direção.
- **Vários caminhos para o mesmo conteúdo:** jogar, buscar por tags, usar o piloto automático, abrir o inventário, emitir o resumo ou ir direto ao currículo.
- **Acessibilidade:** teclado sempre ativo, foco visível, foco preso dentro das janelas abertas (*focus trap*) e devolvido ao botão de origem, rótulos ARIA, contraste WCAG AA nas etiquetas e botões, e `prefers-reduced-motion` respeitado.
- **Guia adaptado ao aparelho:** a janela "Como jogar" e o guia de gestos mudam entre computador e celular; no celular o guia abre em tela cheia.
- **PWA:** o site pode ser instalado no celular e funciona off-line depois da primeira visita (manifesto em `public/manifest.webmanifest`, service worker gerado no build).
- **Desempenho:** só os cartões perto da bike têm textura (veja [2.8](#28-desempenho)).

---

## 3. Como jogar

Ao abrir o site, um **triângulo neon** é desenhado no chão e a **bike 3D sai da terra** de dentro dele. Depois aparece a janela **"Como jogar"**, com as instruções do aparelho (celular ou computador) e um botão grande **"Ver o currículo agora"** para quem prefere ver as experiências sem jogar.

| Ação | Computador | Celular/tablet |
|---|---|---|
| Virar | ◀ ▶ na tela, ou A D / setas laterais | ◀ ▶ na tela |
| Pedalar / frear e ré / turbo | ▲ / ▼ / ⚡ na tela, ou W / S / Shift | ▲ / ▼ / ⚡ na tela |
| Arrastar a bike (botões ocultos no botão **Botões**) | clicar na bike e arrastar | tocar na bike e arrastar |
| Zoom | roda do mouse, pinça no trackpad ou + / − | pinça com dois dedos |
| Zoom normal | duplo clique ou 0 | toque duplo |
| **Buscar por tags** | botão **Buscar tags** (topo) | botão **Buscar tags** (topo) |
| **Piloto automático** | **▶ Piloto automático** (na janela da busca ou na barra da rota) | idem |
| **Retomar o controle** | qualquer tecla ou arrastar a bike | qualquer botão de direção ou arrastar a bike |
| **Saiba Mais** | botão na janela presa no chão, no inventário ou na busca | idem |
| **Resumo do inventário** | botão **Inventário** → **Emitir resumo** | idem |
| Sobre a Marina | clicar na miniatura da foto ou atropelar o primeiro recorte | tocar na miniatura ou atropelar o primeiro recorte |
| Guia de navegação | botão **? Ajuda** | botão **? Ajuda** |
| Som | botão **Som** (créditos: Daniel Micas Jardim da Silva) | botão **Som** (dentro do **Menu**) |
| Recolher / expandir os botões do topo | botão **Menu** | botão **Menu** |
| Fechar janela / página | Esc | botão × / "voltar" |

- A **câmera segue a bike o tempo todo**. A seta neon no chão, o farol e a lanterna mostram para onde ela aponta.
- O **teclado está sempre ativo** (acessibilidade); teclas e botões são o mesmo comando, com a mesma precisão, e funcionam juntos.
- Com os **botões na tela visíveis**, tocar/arrastar a bike não a move. Ocultando os botões (botão **Botões**), arrastar a bike faz ela pedalar até o ponto apontado.
- **6 vidas**: árvores e onças tiram 1; cada recorte explodido devolve 1.

Gestos não suportados abrem um **guia de navegação** adaptado ao aparelho. A bike solta um **rastro de partículas** enquanto se move.

### 3.1 Botões do topo e menu recolhível

Logo abaixo do cabeçalho ficam os botões de ação: **Menu**, **Rebobinar** (para a bifurcação, para o início ou resetar tudo), **Inventário** (com o contador `conquistados/total`), **Buscar tags**, **Ajuda**, **Botões** (mostra/oculta os botões de direção) e **Som**.

| | Computador (acima de 600 px) | Celular (até 600 px) |
|---|---|---|
| Estado inicial | aberto (todos os botões à vista) | recolhido |
| Recolhido | só o botão **Menu** (e a barra da rota, se houver uma rota traçada) | **Menu**, **Inventário** e **Buscar tags** |
| Ao escolher uma opção | o menu continua como está | o menu recolhe sozinho |
| Memória | a última escolha fica guardada no navegador | sempre começa recolhido |

O código fica em `src/ui/hudMenu.js` (estado e eventos) e no bloco "Menu recolhível" de `src/styles/main.css` (o que some em cada tamanho de tela). O botão **Menu** informa o estado aos leitores de tela (`aria-expanded`).

---

## 4. Tecnologias

| Tecnologia | Versão | Para quê |
|---|---|---|
| [Three.js](https://threejs.org/) | 0.186 | Mundo 3D: bike, ruas, árvores, cartões (billboards com textura de canvas), explosão em papel e rota neon |
| [cannon-es](https://pmndrs.github.io/cannon-es/) | 0.20 | Física: bike, árvores e placas com colisão, pedaços de papel |
| [GSAP](https://gsap.com/) | 3.15 | Laço principal do jogo (`gsap.ticker`), câmera, câmera lenta e animações das janelas |
| [Vite](https://vite.dev/) | 8 | Servidor de desenvolvimento e build (`base: './'`, `import.meta.glob` para as capas) |
| JavaScript (módulos ES) | — | Todo o código; sem framework de interface (janelas e páginas são HTML gerado em código) |
| CSS | — | Visual de colagem (preto, roxo e branco), janelas, página "Saiba Mais", busca e barra da rota |
| GitHub Pages + GitHub Actions | — | Hospedagem estática e publicação automática |
| Web App Manifest + Service Worker | — | PWA: instalar no celular e jogar off-line (service worker gerado no build pelo `vite.config.js` a partir de `src/pwa/sw-template.js`) |
| [Abacus](https://abacus.jasoncameron.dev) | — | Contador gratuito de visitantes e visualizações (sem cadastro) |
| Node.js + Playwright (apenas testes) | 24 / — | `npm test` (dados e piloto) e teste do jogo no navegador, no GitHub Actions |

O site é 100% estático: **não há servidor nem banco de dados**. O progresso fica no `sessionStorage` da aba e a preferência do menu do topo no `localStorage`.

---

## 5. Rodando localmente e testes

Requer Node.js 20+ (recomendado: 24 LTS).

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # gera a pasta dist/
npm run preview   # serve o dist/ localmente
npm test          # testes de dados, do resumo do inventário e do piloto automático (rodam no Node, sem navegador)
```

- **`tests/dados.test.mjs`** confere os arquivos de dados: 17/16/22 recortes nas três ruas e 3 formações, ids únicos, capas existentes (e sem sobras), tags, links e atalhos `[texto](#/saiba-mais/id)` apontando para recortes que existem, e o **PDF do diploma de cada formação** (link `./docs/diplomas/…pdf` e arquivo em `public/`). Também confere a **ordem cronológica decrescente** de cada rua (o mais recente perto da bifurcação), se o `sort` bate com a `date` escrita, se cada arquivo ligado por `./docs/…` existe e tem menos de 95 MB, e **avisa** (⚠, sem falhar) sobre arquivo sobrando em `public/docs/experiencias/` e sobre botões que ainda apontam para o Google Drive/Docs.
- **`tests/resumo.test.mjs`** confere o resumo do botão "Emitir resumo": inventário vazio, parcial e completo, números por rua, porcentagem, período, assuntos mais frequentes, que **nenhum recorte não conquistado aparece pelo nome**, a ordem do mais recente ao mais antigo em cada rua, links, texto, nome do arquivo e data no padrão brasileiro.
- **`tests/piloto-automatico.test.mjs`** simula o piloto: ele passa por todos os alvos, não encosta nos outros, fica nas ruas e termina a rota.
- **`tests/jogo-navegador.e2e.mjs`** joga num navegador de verdade (Chromium via Playwright): busca uma tag, liga o piloto, confere os recortes explodidos, abre o "Saiba Mais" e as Formações (com a capa e o PDF do diploma), emite o resumo do inventário, confere a ordem da lista da busca e dos botões ← / →, e abre um vídeo, um áudio e uma imagem do site no visualizador (confere o player, o arquivo servido e a pausa da música de fundo). Roda sozinho no GitHub Actions (veja a [seção 7](#7-publicando-no-github-pages-e-verificação-automática)); localmente exige `npm i --no-save playwright` e o servidor `npm run dev` aberto.

Em modo dev, `window.__game` expõe `scene`, `camera`, `world`, `rig`, `bike`, `totems`, `state`, `sim`, `particles`, `input` e `showProfile()` no console (F12), para depuração. Exemplo: `__game.bike.body.position` mostra onde a bike está.

Abra `http://localhost:5173/?olhos` para ver a **mira de calibração** da foto de perfil (veja [6.13](#613-como-alterar-imagens-e-ativos)).

---

## 6. Guia de manutenção (passo a passo)

> **Regra de ouro:** altere uma coisa de cada vez, salve (Ctrl + S), olhe o resultado no navegador (`npm run dev` atualiza sozinho) e só então passe para a próxima. Se tiver como, rode `npm test` antes de publicar: ele aponta o erro de digitação com uma mensagem clara.
>
> **Sem instalar nada?** Dá para editar direto no GitHub (botão ✏️ em qualquer arquivo → *Commit changes*). A aba **Actions** roda a verificação automática e mostra se o jogo ainda funciona antes de você publicar (veja a [seção 7](#7-publicando-no-github-pages-e-verificação-automática)).

### 6.1 Mapa dos arquivos: onde fica cada coisa

| Quero mexer em… | Arquivo ou pasta |
|---|---|
| **Experiências** (UX/UI Design, Desenvolvimento, Diversos): título, data, texto, links, tags, capa | `src/data/experiencias.js` |
| **Formações** | `src/data/formacoes.js` |
| **Imagens de capa** (a imagem da esquerda de cada slide) | `src/assets/covers/` |
| **Agrupamento das etiquetas** na janela de busca | `src/data/tags.js` |
| Posição das ruas, espaçamento, tamanho do cartão, piloto automático, vidas, floresta… | `src/data/level.js` |
| Aparência do cartão 3D (fontes, cores, o que cabe) | `src/utils/cards.js` |
| Aparência da página "Saiba Mais", busca e barra da rota | `src/styles/main.css` (blocos "Página Saiba Mais", "Busca por tags", "Barra da rota") |
| Textos da página "Saiba Mais" | `src/ui/detail.js` (`pageHTML`) |
| Textos da janela de busca | `src/ui/search.js` (`shellHTML`) |
| Currículo, foto de perfil, favicon, prévia de compartilhamento | veja [6.11](#611-como-alterar-o-favicon) e [6.13](#613-como-alterar-imagens-e-ativos) |

**Você nunca precisa mexer em ids de pasta, posições ou coordenadas** para um recorte novo: o jogo ordena os recortes pela data (`sort`), posiciona cada um na sua rua, alonga a rua, atualiza o inventário, a porcentagem, a busca e o "Você zerou!" sozinho.

### 6.2 Adicionar uma Experiência

**1. Prepare a capa.** É a imagem da esquerda do slide. Salve como `.webp` (aceita também `.png`, `.jpg`, `.jpeg` e `.avif`), com proporção próxima de 1,3 : 1 (ex.: 640 × 490 px) e até uns 150 KB. Sem instalar nada: <https://squoosh.app> converte e reduz no navegador. Dê o **mesmo nome do id** do recorte (ex.: `ux-meu-novo-projeto.webp`) e coloque em `src/assets/covers/`.

**2. Abra `src/data/experiencias.js`** e procure o bloco da rua certa (os blocos são separados por comentários como `══ DESENVOLVIMENTO · 16 recortes ══`, `UX/UI DESIGN · 17 recortes` e `DIVERSOS · 22 recortes`). Copie um recorte parecido e cole logo abaixo dele. A ordem no arquivo **não** importa: a posição na rua vem da data (`sort`), do mais recente (perto da bifurcação) ao mais antigo (no fim).

**3. Preencha os campos** (o objeto completo fica assim):

```js
{
  id: 'ux-meu-novo-projeto',            // único, só minúsculas sem acento, números e hífen
  slide: 50,                            // (opcional) número do slide de origem, só para você se orientar
  group: 'design',                      // 'design' | 'desenvolvimento' | 'diversos' → decide a rua
  title: 'Meu novo projeto de UX',      // título completo (página "Saiba Mais")
  short: 'Novo projeto',                // (opcional) título curto do cartão 3D, para títulos muito longos
  date: '10/03/27',                     // data como você quer mostrar (texto livre)
  sort: '2027-03-10',                   // AAAA-MM-DD: só ordena (do mais recente ao mais antigo); em período, use a data final
  cover: 'ux-meu-novo-projeto.webp',    // arquivo em src/assets/covers/
  summary: 'Resumo curto do cartão.',   // (opcional) sem ele, usa o início do 1º parágrafo
  tags: ['UX/UI Design', 'Figma', 'Prototipação', '2027'],
  paragraphs: [
    'Primeiro parágrafo, com [um link](https://exemplo.com) no meio do texto.',
    'Segundo parágrafo. Para ligar a outra experiência: [veja também](#/saiba-mais/ux-minha-marca).',
  ],
  links: [                              // botões da página "Saiba Mais" ([] se não tiver)
    { label: 'Protótipo no Figma', url: 'https://www.figma.com/…' },
  ],
  related: ['ux-minha-marca'],          // (opcional) ids que aparecem em "Veja também"
},
```

Regras que o `npm test` confere:

- **`group`** é exatamente um destes: `design`, `desenvolvimento`, `diversos`.
- **`tags`**: pelo menos 3; a **1ª** é a categoria da rua, escrita igual (`UX/UI Design`, `Desenvolvimento` ou `Diversos`); a última costuma ser o ano. Mais detalhes em [6.7](#67-tags-etiquetas-e-grupos-da-busca).
- **`paragraphs`**: lista de textos; cada item é um parágrafo. Link no meio do texto: `[texto](https://endereço)`. Atalho para outro recorte: `[texto](#/saiba-mais/id-do-outro)`.
- **`links`**: cada botão tem `label` (o que aparece escrito) e `url` (começa com `https://`, `http://`, `mailto:`, `tel:`, `#/saiba-mais/` ou `./` para um arquivo do próprio site, como `./docs/experiencias/meu-arquivo.pdf`; veja [6.13](#613-como-alterar-imagens-e-ativos)).
- **`sort`**: AAAA-MM-DD e **coerente com `date`** (o ano e, quando houver, o mês e o dia); o teste falha se não bater. Quando a `date` tem **só o ano** (ou só mês/ano), o dia é um palpite: use um `sort` que ponha o recorte onde ele fica na sua apresentação (dois recortes com o mesmo `sort` se desempatam pelo número do `slide`).
- Cuidado com as **vírgulas** no fim de cada campo e de cada objeto, e com **aspas simples dentro de aspas simples** (use aspas "curvas" ’ ou escreva o texto com crases `` ` ``).

**4. Salve e confira** ([6.10](#610-como-conferir-se-deu-certo)). O recorte novo aparece na rua, no inventário, na busca (pelas tags) e no piloto automático.

> ⚠️ **As ruas têm contagem fixa** (UX/UI Design = 17, Desenvolvimento = 16, Diversos = 22, Formações = 3). Ao adicionar ou remover, o teste `npm test` vai falar "esperado 17 recortes, encontrado 18". É um aviso de propósito: se a mudança é intencional, atualize os números em `tests/dados.test.mjs` (constante `EXPECTED`) e nos títulos dos blocos de `experiencias.js`.

### 6.3 Editar uma Experiência

1. Abra `src/data/experiencias.js` e procure pelo título (Ctrl + F).
2. Mude o que quiser: `title`, `date`, `paragraphs`, `links`, `summary`, `tags`… Tudo atualiza sozinho: cartão 3D, janela, janela presa no chão, página "Saiba Mais" e busca.
3. **Mudar a data** (`date` e `sort`, sempre juntos) pode mudar a posição do recorte na rua: a rua vai do mais recente ao mais antigo.
4. **Mudar de rua:** troque `group` **e** a 1ª tag (a categoria) e ajuste os números de [6.2](#62-adicionar-uma-experiência).
5. **Mudar o `id`** muda o endereço da página (`#/saiba-mais/<id>`) e apaga o "conquistado" guardado no navegador de quem já jogou. Se mudar, troque também em todo `related` e atalho `[…](#/saiba-mais/id)` que o citem (o `npm test` acusa os que esquecer) e renomeie a capa.

### 6.4 Remover uma Experiência

1. Em `src/data/experiencias.js`, apague o bloco inteiro `{ … },` do recorte (da `{` até a `},` final).
2. Apague o arquivo da capa em `src/assets/covers/` (o teste só avisa "capa sem uso" se esquecer).
3. Procure o `id` apagado no arquivo (Ctrl + F): remova-o de qualquer `related` e atalho `[…](#/saiba-mais/id)` que o cite — senão o teste falha.
4. Ajuste a contagem fixa da rua, como em [6.2](#62-adicionar-uma-experiência) (`EXPECTED` em `tests/dados.test.mjs`). Ids antigos salvos no navegador de quem já jogou são ignorados automaticamente.

### 6.5 Imagens de capa

- **Onde:** `src/assets/covers/`. **Qual arquivo cada recorte usa:** o campo `cover` (nome do arquivo com extensão, igual ao da pasta).
- **Formatos:** `webp` (recomendado), `png`, `jpg`, `jpeg`, `avif`. **Tamanho:** ~640 px de largura, proporção ≈ 1,3 : 1 e, de preferência, abaixo de 150 KB (são 55 imagens; pastas pesadas deixam o site lento).
- **No cartão 3D** a capa **preenche** o quadro (proporção ≈ 1,3 : 1) e o excesso é cortado nas bordas (foque o centro). **Na página "Saiba Mais"** ela aparece inteira.
- **Trocar uma capa:** substitua o arquivo mantendo o nome (Ctrl + F5 no navegador se a antiga continuar). **Nome novo:** mude também o campo `cover`.
- Se o `cover` aponta para um arquivo que não existe, o cartão mostra um espaço lilás e o `npm test` acusa o nome.
- Não existe mais recorte em PNG recortado à mão: o **cartão é desenhado pelo jogo**. Só a capa é imagem.

### 6.6 Formações: adicionar, editar e remover

As Formações ficam em `src/data/formacoes.js`, com a mesma estrutura das experiências, mais o campo `institution` (e o diploma em PDF dentro de `links`):

```js
{
  id: 'edu-minha-pos-em-dados',
  group: 'formacoes',                       // sempre 'formacoes'
  title: 'Pós-graduação em Ciência de Dados',
  institution: 'Universidade X',            // aparece na página "Saiba Mais"
  date: '2025 – 2027',
  sort: '2027-01-01',
  cover: 'edu-universidade-x-ciencia-de-dados.webp', // imagem do diploma (src/assets/covers/); null = emblema desenhado, com `emblem: 'Univ. X'`
  summary: 'Resumo curto do cartão.',
  tags: ['Formações', 'Dados', 'Pós-graduação', '2027'],   // a 1ª é sempre 'Formações'
  paragraphs: ['Texto completo da formação.'],
  links: [                                  // botões da página "Saiba Mais"
    { label: 'Site oficial', url: 'https://www.universidade-x.edu.br/' },
    { label: 'Diploma (PDF)', url: './docs/diplomas/diploma-ciencia-de-dados-universidade-x.pdf' }, // arquivo em public/docs/diplomas/
  ],
  related: ['ux-minha-marca'],              // experiências relacionadas, em "Veja também"
},
```

- **Adicionar:** copie um bloco existente, mude `id`, `title`, `institution`, `date`/`sort`, `cover`, `tags`, textos e `links`. A rua é alongada sozinha. Coloque a imagem do diploma em `src/assets/covers/` (≈ 640 px de largura, `.webp`) e o PDF em `public/docs/diplomas/`.
- **Editar:** mude os campos. **Remover:** apague o bloco `{ … },`.
- **Sem imagem do diploma?** Escreva `cover: null` e `emblem: 'Sigla'`: o jogo desenha um emblema com a sigla no lugar da capa.
- **Trocar o PDF de um diploma:** substitua o arquivo em `public/docs/diplomas/` mantendo o nome (Ctrl + F5 se o antigo continuar). O `npm test` falha se uma formação ficar sem o PDF ligado ou se o arquivo não existir. Lembre: o PDF fica **público** no site; confira se não traz dados pessoais que você não quer expor.
- Lembre de atualizar `EXPECTED` do teste se o número de formações mudar (hoje 3).

### 6.7 Tags (etiquetas) e grupos da busca

- As tags de cada recorte ficam **no próprio recorte** (campo `tags`). Escrever uma tag nova em qualquer recorte já a faz aparecer na janela **Buscar tags**, com a contagem de recortes.
- A busca **ignora maiúsculas e acentos**; `Saúde` e `saude` são a mesma etiqueta. Escreva sempre do mesmo jeito para ficar bonito (a janela mostra a grafia usada nos dados).
- **Grupos da janela:** `src/data/tags.js` diz a que grupo cada etiqueta pertence (Categoria, Tipo de experiência, Assunto, Design e UX, Ferramentas, Organizações). Tag nova que não está em nenhum grupo vai para **"Outras"** (funciona do mesmo jeito, só fica menos organizada): para organizá-la, acrescente o nome dela numa das listas de `TAG_GROUPS`. Anos (`2026`, `2025`…) entram sozinhos no grupo **Ano**.
- **Boas práticas:** 1ª tag = categoria; depois tipo (Evento, Palestra, Oficina…), assuntos e ferramentas; última = ano. Reaproveite tags já existentes (veja a janela de busca) em vez de criar variações (`IA` x `Inteligência Artificial`).
- **Como a busca combina** (`src/utils/tagIndex.js`): "Qualquer uma" (OU) e "Todas juntas" (E). Cada tag escolhida vira um filtro; o piloto automático explode exatamente os recortes encontrados que ainda estão de pé.

### 6.8 Ruas, espaçamento e tamanho dos cartões

Em `src/data/level.js`:

```js
export const STREETS = {
  desenvolvimento: { x: -46, startZ: -96, step: 18, label: 'Desenvolvimento' },
  design:          { x: -30, startZ: -96, step: 18, label: 'UX/UI Design' },
  diversos:        { x: -14, startZ: -96, step: 18, label: 'Diversos' },
  formacoes:       { x:  30, startZ: -84, step: 24, label: 'Formações' },
}
export const CARD = { width: 2.4, unitW: 285, unitH: 540 }
```

- `x`: posição lateral da rua; `startZ`: onde fica o 1º recorte; `step`: **metros entre dois recortes** (o comprimento da rua se ajusta sozinho à quantidade). Diminua o `step` para a bike chegar mais rápido ao fim da rua.
- `CARD.width` é a largura do cartão no mundo em metros (cartões maiores = mais legíveis de longe).
- Se mover a **rua** (`x`), mova também as placas dela (`SIGNS`) e a estrada (`ROADS`) — veja [6.12](#612-placas-ruas-limites-e-zonas-de-câmera).
- Para descobrir uma coordenada exata, pedale até o lugar e digite `__game.bike.body.position` no console (F12, só no `npm run dev`).

### 6.9 Piloto automático: ajustes

Em `src/data/level.js`, objeto `AUTOPILOT`:

| Campo | Valor | O que faz |
|---|---|---|
| `cruiseSpeed` | 13 | velocidade em reta (m/s); acima do `BIKE.maxSpeed` a bike usa o turbo sozinha |
| `turnSpeedFactor` | 0.8 | quão perto do limite de curva a bike vai (menor = curvas mais lentas e seguras) |
| `lookahead` | `[3.5, 7]` | distância (m) do ponto que a bike "persegue" à frente na rota |
| `detour` | 2.8 | quanto a bike desvia para contornar um recorte não escolhido |
| `returnLane` | 2.0 | deslocamento da pista de volta (como mão dupla) e raio do retorno em "U" |
| `overshoot` | 14 | metros que segue depois do último recorte de uma rua antes de voltar |
| `cornerRadius` | 12 | suavização das esquinas (maior = curvas mais abertas) |

A lógica fica em `src/core/route.js` (planejamento da rota, sem 3D, testável no Node) e `src/world/autopilot.js` (direção, linha neon e marcadores). `npm test` simula o piloto em todas as ruas; se mudar esses números e o teste reclamar, volte atrás ou suavize os valores.

### 6.10 Como conferir se deu certo

1. **`npm test`** (se tiver Node): confere contagens 17/16/22/3, ids únicos, capas, links, diplomas em PDF, `related` e tags, o resumo do inventário, e simula o piloto.
2. **`npm run dev`** e abra o endereço mostrado. Use **Buscar tags** → escolha a tag do recorte → **▶ Piloto automático**: a bike deve ir até ele, explodir e deixar o **"Saiba Mais"** no chão. Abra a página e confira capa, título, data, tags, texto, links e o endereço `#/saiba-mais/<id>`.
3. **No GitHub:** ao enviar para uma branch ou abrir um Pull Request, a aba **Actions** roda a **Verificar build e jogo**: build, `npm test` e o jogo num navegador de verdade (veja a [seção 7](#7-publicando-no-github-pages-e-verificação-automática)).

### 6.11 Como alterar o favicon

O favicon é o ícone que aparece na aba do navegador, nos favoritos e na tela inicial do celular. O projeto usa **dois arquivos**, ambos na pasta `public/` (arquivos dessa pasta são copiados para o site sem mudar de nome):

| Arquivo | Para quê | Formato |
|---|---|---|
| `public/favicon.svg` | Aba do navegador e favoritos (navegadores modernos) | SVG (vetor, qualquer tamanho) |
| `public/apple-touch-icon.png` | Ícone ao "Adicionar à tela de início" no iPhone/iPad e em alguns Android | PNG 180×180 px, sem transparência |

**Passo a passo:**

1. **Crie o ícone.** Use um editor como Figma, Illustrator ou Inkscape e exporte:
   - a versão **SVG** (quadrada, sem texto pequeno, poucas cores);
   - a versão **PNG de 180×180 px** com fundo sólido (o iOS não usa transparência).
   Se só tiver um PNG, converta para SVG em <https://www.pngtosvg.com> ou gere os dois tamanhos em <https://realfavicongenerator.net>.
2. **Substitua os arquivos** mantendo exatamente os mesmos nomes:
   - sobrescreva `public/favicon.svg`;
   - sobrescreva `public/apple-touch-icon.png`.
3. **Confira a referência no `index.html`** (não precisa mudar se manteve os nomes). Procure pelo bloco `Favicon e cor do tema`:
   ```html
   <link rel="icon" type="image/svg+xml" href="./favicon.svg" />
   <link rel="apple-touch-icon" sizes="180x180" href="./apple-touch-icon.png" />
   <meta name="theme-color" content="#0d0b10" />
   ```
   - Se quiser usar **outro nome ou formato** (ex.: `icone.png`), troque o `href` e o `type` (`image/png`).
   - Para adicionar um **PNG de 32×32** como reserva para navegadores antigos, acrescente uma linha: `<link rel="icon" type="image/png" sizes="32x32" href="./favicon-32.png" />`.
   - `theme-color` é a cor da barra do navegador no celular; combine com o fundo do ícone.
4. **Teste:** rode `npm run dev` e abra a página. Se o ícone antigo continuar aparecendo, é cache do navegador: aperte Ctrl + F5 ou abra em uma aba anônima.
5. **Publique** (`git add . && git commit -m "Novo favicon" && git push`).

### 6.12 Placas, ruas, limites e zonas de câmera

Além das ruas dos recortes ([6.8](#68-ruas-espaçamento-e-tamanho-dos-cartões)), `src/data/level.js` guarda estes objetos editáveis: `END_SIGNS` (placas de fim de rota), `CRITTERS.jaguars` (caminho das onças), `FOREST` (árvores e flores), `SIGNS` (placas magnéticas) e `ZONES` (câmera).

#### Placas magnéticas (`SIGNS`)

```js
{ label: 'Design', x: -35, z: -84, image: 'signs/design.webp', pull: [-30, -86] }
```
`label` é o texto do recorte provisório, `x/z` a posição do poste, `image` o recorte em `src/assets/cutouts/` e `pull` o ponto para onde a placa "puxa" a bike quando ela passa perto sem virar.

#### Ruas (`ROADS`), limites (`BOUNDS`), pontos do rebobinar (`CHECKPOINTS`) e zonas de câmera (`ZONES`)

- `ROADS`: cada rua é um segmento `[[x1, z1], [x2, z2]]`; `ROAD_WIDTH` é a largura.
- `BOUNDS`: até onde a bike e a câmera podem ir.
- `CHECKPOINTS`: para onde o botão Rebobinar leva (`start` e `fork`).
- `ZONES`: áreas onde a câmera muda de enquadramento e mostra um aviso. Cada zona tem `test` (função que recebe a posição da bike e devolve true/false), `view` (offset e look da câmera) e `message` (opcional).

> Se mover uma rua (`ROADS`), mude também o `x` dela em `STREETS` e as placas dela. O piloto automático e a linha da rota usam `ROADS`: eles seguem a rua nova sozinhos.

### 6.13 Como alterar imagens e ativos

| Ativo | Onde colocar | Observações |
|---|---|---|
| **Foto de perfil** (miniatura, céu e janela "Sobre") | `src/assets/images/profile.jpeg` | Nome configurado em `PROFILE.image` (`level.js`). Aceita jpg, jpeg, png, webp ou avif. Até 1600 px no maior lado. |
| **Imagem de prévia ao compartilhar** (WhatsApp/LinkedIn) | `public/og-image.jpg` | 1200×630 px, JPEG com **até ~300 KB** (o WhatsApp ignora imagens pesadas). Na tag `og:image` o endereço é `https://…/portfolio/og-image.jpg`, **sem** `/public/`. |
| **Favicon** | `public/favicon.svg` + `public/apple-touch-icon.png` | Veja [6.11](#611-como-alterar-o-favicon). |
| **Ícones do topo** (LinkedIn, GitHub, e-mail, WhatsApp, CV) | `src/assets/ui/icons/*.svg` | Substitua mantendo o nome. Para um ícone novo, copie um `<a>` em `index.html` (`<nav class="hud-links">`). |
| **Bicicleta** | não usa imagem | É um modelo 3D montado em `src/world/bike.js` (cores no objeto `COLORS`). |
| **Primeiro recorte** ("Marina Micas Jardim") | não usa imagem própria | O jogo desenha um cartão com a foto de perfil; é o modelo do visual dos cartões das ruas. |
| **Música** | `public/som.mp3` | Troque mantendo o nome (ou ajuste `AUDIO.file`). O arquivo atual já foi **tratado para ficar ambiente**: veja [6.14](#614-como-ajustar-parâmetros-do-jogo) e a nota abaixo da tabela. |
| **Diplomas e certificados (PDF)** | `public/docs/diplomas/*.pdf` | Um por formação; o endereço vai no campo `links` da formação (`./docs/diplomas/arquivo.pdf`). Veja [6.6](#66-formações-adicionar-editar-e-remover). |
| **Placas** | `src/assets/cutouts/signs/*.webp` | Opcional: sem imagem o jogo desenha a placa. Nomes: `experiencias`, `formacoes`, `desenvolvimento`, `design`, `diversos`. |
| **Experiências / Formações** (capa de cada cartão e da página "Saiba Mais") | `src/assets/covers/*.webp` | O nome deve ser idêntico ao campo `cover` do recorte. Veja [6.5](#65-imagens-de-capa). |
| **Arquivos dos botões dos recortes** (PDF, vídeo .mp4, áudio .mp3, imagem .jpg) | `public/docs/experiencias/` | Nome sugerido: `<id-do-recorte>--<descrição>.<extensão>`. O botão aponta para `./docs/experiencias/<arquivo>` (campo `links` do recorte). PDFs abrem no leitor do navegador (no celular, "Abrir PDF"/"Baixar"); vídeo, áudio e imagem abrem num player do visualizador, com botão "Baixar". Veja a nota abaixo da tabela. |
| **Currículo em PDF** | `public/docs/curriculo-marina-micas.pdf` | Nome exato; o botão "CV" do topo aponta para ele. **Tem que ser dentro de `public/`**: a pasta `docs/` da raiz funciona no `npm run dev`, mas não vai para o site publicado. |

> **Arquivos dos recortes (`public/docs/experiencias/`):** foram trazidos do Google Drive para o repositório os arquivos que exigiam permissão de acesso (21 dos 25). Para trocar um, substitua o arquivo mantendo o nome; para ligar um novo, coloque-o na pasta e use o caminho no `links` do recorte. Vídeos devem ser **MP4 (H.264/AAC)** (já estão otimizados para começar a tocar logo: `+faststart`) e áudios **MP3**; o GitHub não aceita arquivo acima de **100 MB** (o `npm test` falha acima de 95 MB; para vídeo maior, use um link do YouTube "não listado"). Arquivos sobrando na pasta aparecem como aviso no `npm test`. Os **4 links que ainda estão no Google** (2, 8, 13 e 24) e os links do Google que existem **dentro de PDFs** (como o currículo) estão listados em [`docs/LINKS-DO-GOOGLE-DRIVE.md`](docs/LINKS-DO-GOOGLE-DRIVE.md).

> **Música de fundo (`public/som.mp3`):** o arquivo foi **tratado com o ffmpeg** para soar como som ambiente: ficou **~10 dB mais baixo** que o original (de −8,3 para −18,3 LUFS, cerca de metade do volume percebido), teve o **sub-grave abaixo de ~35 Hz** e os **chiados acima de ~12 kHz** suavizados (ruídos que os alto-falantes pequenos distorcem), o **silêncio do começo e do fim** cortado (a música repete sem "buraco") e recebeu título e autor nas informações do arquivo. Não foi usado um "removedor de ruído" porque a música é densa e não tem chiado de fundo mensurável: esse tipo de filtro deixaria o som "aquoso". O volume continua ajustável no jogo (`AUDIO.volume`, em `level.js`). O arquivo original continua no histórico do Git (commits anteriores a este tratamento), caso queira voltar. Ao trocar a música, trate a nova da mesma forma ou ajuste `AUDIO.volume`.

> **Regra da pasta `public/`:** o Vite copia o *conteúdo* de `public/` para a raiz do site publicado. Então `public/docs/x.pdf` vira `https://…/portfolio/docs/x.pdf` e, no HTML, o link é `./docs/x.pdf`. Nunca escreva `/public/` em um endereço. Arquivos fora de `public/` (e que não são importados pelo código) não entram no site.

**Dicas para as capas:** WebP, ~640 px de largura, proporção ≈ 1,3 : 1, até ~150 KB. Os cartões das Experiências e Formações são **desenhados pelo jogo** (a capa é a única imagem do cartão) e viram os pedaços de papel na explosão. As placas ainda aceitam recortes em PNG/WebP com fundo transparente.

#### Foto de perfil: calibrando a posição dos olhos

A foto aparece em três lugares: miniatura no canto superior esquerdo, fundo sutil do "céu" e janela "Sobre a Marina". No céu, a foto é ampliada para cobrir a tela de modo que **os olhos fiquem sempre no mesmo ponto da tela**, em qualquer tamanho de janela, pan ou zoom. Para isso o jogo precisa saber onde os olhos estão na foto:

1. Coloque a foto em `src/assets/images/profile.jpeg` (ou outro nome, ajustando `PROFILE.image`).
2. Abra `http://localhost:5173/?olhos`: uma **mira vermelha** marca o ponto onde os olhos devem estar.
3. Em `src/data/level.js`, ajuste `PROFILE.eyes` (fração da foto: `x` 0 = esquerda, 1 = direita; `y` 0 = topo, 1 = base) até a mira ficar sobre os olhos. Salve e a página atualiza.
4. Se quiser os olhos em outro ponto **da tela**, ajuste `PROFILE.anchor` (fração da janela). O padrão `{ x: 0.5, y: 0.3 }` deixa os olhos a 30% da altura, abaixo do HUD do topo.
5. Teste redimensionando a janela e no modo celular do F12 (Ctrl + Shift + M): a mira deve continuar sobre os olhos.

### 6.14 Como ajustar parâmetros do jogo

| Quero mudar… | Arquivo | O que alterar |
|---|---|---|
| **Velocidade, curva e precisão da bike** (teclado e botões) | `src/data/level.js`, `BIKE` | `maxSpeed: 10`, `boostSpeed: 16` (m/s), `turnRate: 2.4` (rad/s), `pivotFactor`, `accel`, `brake`, `turnSmoothing`; arraste em `BIKE.drag`. |
| **Vidas** | `src/data/level.js`, `LIVES` | `start: 6`, `treeDamage`, `jaguarDamage`, `cutoutHeal`, `invulnerableSeconds`. |
| **Floresta, bichos e neve** | `src/data/level.js`, `FOREST`, `CRITTERS`, `SNOW` | Quantidades, cores, caminhos das onças, transparência da neve. |
| **Abertura** (triângulo neon) | `src/data/level.js`, `INTRO` | Tamanho, tempos e cores. |
| **Música** | `src/data/level.js`, `AUDIO` | Arquivo (`public/som.mp3`), volume e crédito. `volume: 0.30` é o controle do jogo: `0.15` quase sussurro, `0.50` mais presente. |
| **Placas de fim de rota** | `src/data/level.js`, `END_SIGNS` | Rota, posição e frase poética. |
| **Piloto automático** (velocidade, desvios, esquinas) | `src/data/level.js`, `AUTOPILOT` | Veja [6.9](#69-piloto-automático-ajustes). |
| **Espaçamento das ruas e tamanho do cartão** | `src/data/level.js`, `STREETS` e `CARD` | Veja [6.8](#68-ruas-espaçamento-e-tamanho-dos-cartões). |
| Distância em que os cartões ganham/perdem textura | `src/world/totems.js` | `LOAD_DIST = 100`, `UNLOAD_DIST = 130` (m). Menor = menos memória; maior = cartões nítidos de mais longe. |
| Nitidez do desenho do cartão | `src/utils/cards.js` | `RESOLUTION = 1.6` (maior = mais nítido e mais memória). |
| Velocidade mínima para atropelar | `src/world/totems.js` | `const HIT_SPEED = 2` (m/s). |
| **Intensidade do zoom** (roda do mouse, pinça, teclas) | `src/core/input.js`, objeto `SETTINGS.zoom` | `wheel: 0.0014` (por pixel da roda), `trackpadPinch: 0.012`, `key: 0.16` (por toque em + / −). Maior = zoom mais rápido. |
| Limites e suavidade do zoom | `src/core/CameraRig.js`, `constructor` | `zoomLimits = { min: 0.45, max: 1.9 }` (0.45 = bem perto; 1.9 = quase o dobro da distância); `zoomSmoothing = 14` (maior = segue o gesto mais rápido). |
| **Câmera** (quão colada na bike) | `src/main.js`, `rig.lag` | `8` jogando, `14` no rebobinar (maior = cola mais). Não existe mais pan: a câmera segue a bike sempre. |
| Área para "pegar" a bike com o dedo | `src/core/input.js`, `SETTINGS.drag` | `bikeHitRadius: 48` (px). Só vale com os botões na tela ocultos. |
| Botões na tela (tamanho, começar ocultos) | `main.css` `--pad-size`; `src/ui/controls.js` `DEFAULT_VISIBLE` | 64 px (58 no celular); `true` = começam visíveis. |
| Toque duplo, toque longo | `src/core/input.js`, `SETTINGS.tap` e `longPressMs` | `doubleGap: 320` ms entre toques; `longPressMs: 900`. |
| **Cores do cenário** (mundo 3D) | `src/data/level.js`, `PALETTE` | Códigos `#RRGGBB`. Cor do chão: `'#17111f'` em `buildGround` (`environment.js`); das ruas: `'#2a1f3d'`. |
| Cores das janelas, botões e HUD | `src/styles/main.css`, bloco `:root` | Mesmas variáveis (`--purple`, `--lilac`…). Mantenha igual à `PALETTE`. |
| Enquadramento padrão da câmera | `src/data/level.js`, `DEFAULT_VIEW` | `offset` (posição da câmera em relação à bike) e `look` (para onde olha). |
| Neblina / alcance de visão | `src/core/stage.js` | `scene.fog = new THREE.Fog(PALETTE.black, 45, 150)` (começa a 45 m, total a 150 m). |
| **Partículas da bike** | `src/data/level.js`, `PARTICLES` | `enabled`, `max` (quantidade), `perMeter` (densidade), `minSpeed`, `life` (duração em s), `size` (metros), `colors`, `additive` (brilho somado ou papel opaco). Forma da partícula: `makeSparkTexture()` em `src/world/particles.js`. |
| **Foto no céu** (opacidade, faixa, modo) | `src/data/level.js`, `PROFILE.sky` | `opacity: 0.22` (0 a 1), `fadeFrom`/`fadeTo` (de onde até onde a foto some, fração da altura), `blend: 'screen'` ou `'normal'`. |
| Efeito do atropelo (câmera lenta, tremida) | `src/main.js`, `cinematicHit()` | `timeScale: 0.12` (12% da velocidade), `'+=0.35'` (quanto tempo fica lento), `rig.shake(0.5, 0.45)`. |
| Quando o guia de gestos aparece | `src/core/invalidGestures.js`, `RULES` | `threshold` (repetições) e `windowMs`. |
| Easter egg da bike (quando o aviso aparece) | `src/main.js`, `maybeTellBikeStory()` | `movingFor < 4`: segundos pedalando até o aviso. |
| Rebobinar (velocidade e visual Matrix) | `src/core/timeMachine.js` e `src/ui/matrix.js` | `total / 45` (m/s); `GLYPHS`, `FONT_PX`, `SPEED` da chuva. |

### 6.15 Como manter o SEO

Tudo fica no `<head>` do [`index.html`](index.html), em blocos comentados:

- **Título e descrição** (`<title>`, `meta description`, `keywords`, `author`): o que o Google mostra. Título até ~60 caracteres úteis; descrição entre 120 e 160.
- **Open Graph** (`og:*`) e **Twitter Cards** (`twitter:*`): montam o cartão de prévia no WhatsApp, LinkedIn, Facebook, Telegram e X. A imagem é `public/og-image.jpg` (1200×630) e **precisa de endereço completo** (`https://…`).
- **JSON-LD** (`<script type="application/ld+json">`): dados estruturados `Person` (quem é a Marina) e `CreativeWork` (o que é o portfólio). Troque os endereços de `sameAs` pelos perfis reais e atualize `dateModified` quando fizer mudanças grandes.
- **Favicon e `theme-color`**: veja [6.11](#611-como-alterar-o-favicon).
- `public/robots.txt` e `public/sitemap.xml`: permitem a indexação e apontam o endereço da página.
- **Busca por assunto e SEO:** as tags e os textos de cada recorte também alimentam a página "Saiba Mais" (título da aba = título do recorte). O link `#/saiba-mais/<id>` é compartilhável, mas o Google trata tudo depois do `#` como a mesma página; por isso a descrição geral do `<head>` continua sendo o que importa para a indexação.

**Se o endereço do site mudar** (outro nome de repositório ou domínio próprio), procure por `https://marinamicas.github.io/portfolio/` em `index.html`, `public/robots.txt` e `public/sitemap.xml` e troque em todos.

**Para testar:** cole o endereço publicado em <https://www.opengraph.xyz> (prévia OG), <https://validator.schema.org> (JSON-LD) e <https://search.google.com/test/rich-results>. WhatsApp e LinkedIn guardam a prévia em cache: depois de trocar a imagem, use o [Post Inspector do LinkedIn](https://www.linkedin.com/post-inspector/) para atualizar.

### 6.16 Textos e o easter egg da bicicleta

Os textos longos ficam em `TEXTS` (`src/data/level.js`): apresentação (`intro`), frase do horizonte (`end`), "Você zerou!" (`win`), Game Over, confirmação do reset, pergunta de recomeço e o **easter egg da bike** (`bike`):

> "A escolha da bicicleta não foi por acaso: amo andar de bike!"

Ele aparece em dois lugares: na janela **"Sobre a Marina"** (clique na miniatura da foto) e, uma vez por visita, como aviso 1,5 s depois do primeiro arraste da bike (lógica em `maybeTellBikeStory()`, `src/main.js`). Os textos dos botões e títulos das janelas ficam em `src/ui/screens.js` e `src/ui/profile.js`; os do guia de navegação em `src/ui/guide.js`.

---

## 7. Publicando no GitHub Pages e verificação automática

O site é publicado por dois arquivos do GitHub Actions, em `.github/workflows/`:

| Arquivo | Quando roda | O que faz |
|---|---|---|
| [`deploy.yml`](.github/workflows/deploy.yml) | a cada `push` na branch **`main`** | gera o build e **publica** no GitHub Pages |
| [`verificar-build.yml`](.github/workflows/verificar-build.yml) | a cada push em **qualquer outra branch** e em todo **Pull Request** | **não publica**: gera o build, roda `npm test` e joga o jogo num Chromium de verdade (busca de tag, piloto automático, "Saiba Mais", Formações com diploma em PDF, resumo do inventário e link direto). Fotos da tela ficam no log e em *Artifacts* |

**Fluxo recomendado (seguro):**

1. Faça as mudanças numa **branch** (no GitHub: botão da branch → *New branch*; ou `git checkout -b minha-mudanca`).
2. Envie e abra um **Pull Request** para a `main`. A aba **Actions** mostra o resultado de **Verificar build e jogo** (✅ ou ❌ com a mensagem do que falhou).
3. Com ✅, clique em **Merge pull request**. O `deploy.yml` publica sozinho em poucos minutos.

```bash
git checkout -b atualiza-experiencias       # cria a branch
git add .                                   # prepara tudo
git commit -m "Atualiza experiências"
git push -u origin atualiza-experiencias    # envia; abra o Pull Request no GitHub
```

Na primeira vez: **Settings → Pages → Build and deployment → Source: GitHub Actions**. O `vite.config.js` usa `base: './'`, então funciona com qualquer nome de repositório. Endereço publicado: <https://marinamicas.github.io/portfolio/>.

**Antes de publicar pela primeira vez:**

1. Em `index.html`, troque os links do header: `SEU-PERFIL` (LinkedIn), `seu-email@exemplo.com` e `55DDDNUMERO` (WhatsApp). Troque também em `sameAs` do JSON-LD e no bloco `<noscript>`.
2. Coloque o currículo em `public/docs/curriculo-marina-micas.pdf`.
3. Confira a foto de perfil em `src/assets/images/profile.jpeg` e a calibração dos olhos ([6.13](#613-como-alterar-imagens-e-ativos)).
4. Se trocar `public/og-image.jpg`, mantenha 1200×630 e até ~300 KB.
5. Troque os `https://example.com` dos links em `src/data/level.js`.

> **Link direto para um recorte:** depois de publicado, `https://marinamicas.github.io/portfolio/#/saiba-mais/<id>` abre a página "Saiba Mais" dele (use o botão "Copiar link" da própria página). É um bom link para o currículo, o LinkedIn e o e-mail.

---

## 8. Arquitetura do código

Todos os arquivos têm comentários didáticos em português: cabeçalho com o papel do módulo e "Onde mexer", e explicação em cada função, variável e evento.

```
portfolio/
├── index.html               # estrutura da página + SEO (meta, OG, Twitter, JSON-LD, favicon), botão "Buscar tags" e barra da rota
├── public/                  # copiados sem alteração para o site
│   ├── favicon.svg, apple-touch-icon.png, og-image.jpg
│   ├── robots.txt, sitemap.xml
│   ├── manifest.webmanifest, icons/  # PWA: manifesto e ícones do app instalado
│   ├── som.mp3              # música de fundo (Daniel Micas Jardim da Silva)
│   └── docs/                # currículo em PDF, diplomas/ (PDF do diploma de cada formação) e experiencias/ (PDF, vídeo, áudio e imagem dos botões dos recortes)
├── docs/MANUAL-DE-ATUALIZACAO.md  # manual passo a passo para iniciantes
├── docs/LINKS-DO-GOOGLE-DRIVE.md  # links do Google Drive/Docs: o que já veio para o repositório, o que ainda falta e os links dentro de PDFs
├── tests/
│   ├── dados.test.mjs            # confere os arquivos de dados (17/16/22/3, capas, links, diplomas, tags, ordem cronológica, arquivos do site)
│   ├── resumo.test.mjs           # confere o resumo do inventário ("Emitir resumo")
│   ├── piloto-automatico.test.mjs # simula o piloto automático (rota, alvos, desvios, fim)
│   └── jogo-navegador.e2e.mjs    # joga num Chromium (Playwright); roda no GitHub Actions
├── .github/workflows/
│   ├── deploy.yml                # main → build → GitHub Pages
│   └── verificar-build.yml       # outras branches e Pull Requests → build + testes + jogo no navegador
└── src/
    ├── main.js              # "maestro": inicialização, abertura, loop, atropelos, batidas, vidas e piloto
    ├── pwa.js, pwa/sw-template.js # registro e modelo do service worker (PWA off-line)
    ├── data/
    │   ├── experiencias.js  # ★ as 55 Experiências (UX/UI Design 17, Desenvolvimento 16, Diversos 22): texto, links, tags, capa
    │   ├── formacoes.js     # ★ as 3 Formações
    │   ├── tags.js          # ★ grupos da janela "Buscar tags"
    │   └── level.js         # ruas (STREETS), cartões (CARD), placas, AUTOPILOT, BIKE, LIVES, FOREST, CRITTERS, SNOW, INTRO, AUDIO…
    ├── styles/main.css      # cabeçalho, botões, janelas, página "Saiba Mais", busca, barra da rota, rebobinar Matrix
    ├── assets/
    │   ├── covers/          # ★ capas (a imagem da esquerda de cada slide)
    │   ├── images/          # ★ foto de perfil (profile.jpeg)
    │   ├── cutouts/         # recortes que ainda são imagens: placas, avatar, horizonte, decoração
    │   └── ui/icons/        # ícones do topo (PNG 40 × 40 px, mesmo estilo)
    ├── core/
    │   ├── stage.js         # renderer, cena, câmera, luzes e área do canvas (abaixo do cabeçalho)
    │   ├── physics.js       # mundo cannon-es + materiais de contato
    │   ├── route.js         # planejador da rota e seguidor (sem 3D, testável no Node)
    │   ├── CameraRig.js     # câmera que segue a bike sempre: zoom, enquadramentos, tremida
    │   ├── input.js         # teclado + botões na tela (mesmo comando), zoom, sensibilidades
    │   ├── pointerControls.js # arrastar a bike (botões ocultos), pinça, toque duplo
    │   ├── device.js, invalidGestures.js
    │   ├── state.js         # inventário e vidas no sessionStorage
    │   ├── timeMachine.js   # gravação da trajetória, rebobinar rápido, viagens do inventário
    │   └── visitors.js      # contador de visitantes (API Abacus)
    ├── world/
    │   ├── environment.js   # chão, ruas, prismas físicos, placas, placas de fim de rota, horizonte
    │   ├── totems.js        # cartões colecionáveis (textura sob demanda), atropelo e explosão em papel
    │   ├── autopilot.js     # piloto automático: linha neon da rota, marcadores e direção da bike
    │   ├── bike.js          # bike 3D low-poly + corpo físico + arraste + seta de direção
    │   ├── intro.js, forest.js, critters.js, snow.js, particles.js
    ├── ui/
    │   ├── search.js        # janela "Buscar tags" e barra da rota
    │   ├── detail.js        # página "Saiba Mais" (montada dos dados) e endereço #/saiba-mais/<id>
    │   ├── pins.js          # janelas presas no chão (com o botão "Saiba Mais")
    │   ├── screens.js       # barra, vidas, item, inventário, zerou, game over, fim das vidas, resetar
    │   ├── resumo.js        # janela do resumo do inventário (botão "Emitir resumo": copiar, baixar, imprimir)
    │   ├── viewer.js        # visualizador em tela cheia: links externos, PDFs e vídeo/áudio/imagem do site
    │   ├── hudMenu.js       # menu recolhível dos botões do topo (celular e computador)
    │   ├── a11y.js          # foco preso nas janelas e volta do foco (acessibilidade)
    │   ├── icons.js         # ícones das janelas (PNG de src/assets/ui/icons e SVG)
    │   ├── onboarding.js, guide.js, controls.js, audio.js, matrix.js, profile.js, modal.js, effects.js
    └── utils/
        ├── cards.js         # desenha o cartão 3D de cada recorte em canvas (capa, título, tags, resumo)
        ├── covers.js        # localiza as imagens de src/assets/covers
        ├── tagIndex.js      # índice de etiquetas: busca sem acento, OU/E, grupos
        ├── resumo.js        # monta o resumo do inventário (números, assuntos, texto), sem DOM: testado no Node
        ├── richText.js      # mini-marcação [texto](url) dos textos e proteção contra HTML
        ├── hosts.js         # sites que não podem aparecer dentro do jogo (LinkedIn, lnkd.in, Instagram…): abrem em nova guia (ou no cartão "Abrir em nova guia" / "Copiar", se a guia for bloqueada)
        └── textures.js, helpers.js, profileImage.js
```

**Como o piloto automático funciona (resumo técnico):** `core/route.js` transforma `ROADS` num grafo, escolhe a ordem de visita dos recortes escolhidos (entrada → bifurcação → ruas), insere desvios laterais para não atropelar os que não foram escolhidos e retornos em "U" nos finais de rua, arredonda as esquinas (curvas de Bézier) e calcula um limite de velocidade pela curvatura. `world/autopilot.js` segue essa linha por *pure pursuit*: escolhe um ponto à frente e escreve `forward/turn/boost` no mesmo objeto `input` usado pelo teclado, então a física e a bike não sabem a diferença. Qualquer entrada manual devolve o controle.

**Como os cartões 3D funcionam:** `utils/cards.js` desenha cada cartão num `<canvas>` e `world/totems.js` o usa como textura de um plano que olha sempre para a câmera. Só os cartões **perto da bike** têm textura (`LOAD_DIST`/`UNLOAD_DIST`); os distantes são liberados da memória. Ao explodir, a textura passa para os pedaços de papel e é liberada junto com eles.

**Como a foto do céu funciona:** a câmera do jogo olha para o chão, então o céu de verdade quase nunca aparece. A foto é uma camada HTML fixa por cima do canvas, em modo de mistura `screen` (só clareia o que está escuro), o que dá o efeito de fundo sem cobrir nada. Como a camada é fixa na área do jogo, zoom e movimento da câmera não a afetam; `src/ui/profile.js` recalcula tamanho e posição a cada redimensionamento mantendo os olhos no ponto `PROFILE.anchor`.

**Como as partículas funcionam:** `src/world/particles.js` reserva um pool de `PARTICLES.max` partículas em uma única malha `THREE.Points`. A cada quadro mede quanto a bike andou, solta novas partículas ao longo do trecho (`perMeter`) e envelhece as vivas; um shader encolhe o tamanho e reduz a transparência conforme a vida (1 → 0).

---

## 9. Regras de jogo implementadas

- **Progresso:** cada recorte atropelado conta uma vez e fica em `sessionStorage`, válido enquanto a aba estiver aberta.
- **Estado final mantido:** recortes conquistados continuam destruídos, com a janela "Saiba Mais" presa no chão, ao rebobinar e ao recarregar a página.
- **Rebobinar:** para a bifurcação das placas ou para o início, em alta velocidade e com visual "Matrix" (cena verde e chuva de caracteres). Os objetos soltos voltam ao lugar; o inventário é mantido. A rota do piloto automático é apagada.
- **Reset completo:** menu **⟲ Rebobinar → ↺ Resetar tudo** (com confirmação) ou **Tentar novamente → Resetar tudo**.
- **Vidas:** 6 no início; árvore ou onça tira 1, recorte explodido devolve 1 (máximo 6). Com zero aparece **"Fim das vidas!"** (tentar de novo, ver currículo ou ir aos contatos). O piloto automático não perde vidas.
- **Primeiro recorte:** cartão com a foto; ao ser atropelado abre a janela "Sobre a Marina" e depois fica preso no chão como os outros.
- **Experiências e Formações:** cartões desenhados em código; ao explodir, abrem a janela com o resumo, ficam presos no chão com o botão **"Saiba Mais"** e entram no inventário.
- **"Saiba Mais":** página em tela cheia gerada dos dados, com capa, título, data, tags, texto completo e links; tem endereço próprio (`#/saiba-mais/<id>`), pausa o jogo enquanto está aberta e fecha com Esc ou "voltar".
- **Busca por tags:** janela enxuta com a caixa de busca (etiquetas sugeridas logo abaixo enquanto digita), "Ver todas as tags" com os grupos recolhíveis, modo "Qualquer uma"/"Todas juntas" (com 2 ou mais etiquetas), ícones "i" explicando Piloto automático e Traçar rota, e a lista dos recortes encontrados (e os que já foram conquistados, com o "Saiba Mais").
- **Rota:** linha neon com setas no chão até os recortes ainda de pé; barra no topo com o andamento.
- **Piloto automático:** explode todos os recortes da rota (e só eles); contorna os outros; qualquer comando manual devolve o controle; pausa com janelas abertas.
- **Fim de rota:** cada rua termina numa placa com uma frase poética.
- **Cabeçalho:** fundo sólido; o canvas do jogo começa abaixo dele, então os contatos ficam sempre visíveis.
- **Placas magnéticas:** ao passar perto de uma placa sem virar, a bike é puxada suavemente para a rua que ela indica (não atrapalha o piloto automático).
- **Inventário:** mostra os recortes de cada rua em ordem cronológica decrescente, os conquistados em destaque, se o link "saiba mais" foi aberto e o botão **Saiba Mais**. Clicar num recorte leva a bike até ele. O botão **Emitir resumo** gera o resumo do que foi conquistado (veja [2.7](#27-resumo-do-inventário-emitir-resumo)).
- **Game Over:** só ao tentar **fechar ou recarregar a aba** sem 100% do inventário (aviso nativo do navegador; se a pessoa ficar, aparece o Game Over).
- **Contatos do topo** (LinkedIn, GitHub, e-mail, WhatsApp, currículo, também nas janelas "Zerou", "Contatos" e "Sobre"): abrem **direto** no destino, em nova aba (o e-mail abre o app de e-mail). Isso vem do atributo `data-viewer-skip` em cada `<a>` do `index.html`.
- **Links dos recortes:** abrem num visualizador em tela cheia dentro do jogo. Sites que proíbem iframe (LinkedIn, inclusive os links curtos `lnkd.in`, Instagram, GitHub, apps do Streamlit etc.) abrem **direto em nova guia** (o jogo continua aberto na guia original); se o navegador bloquear a nova guia, aparece um cartão com **"Abrir em nova guia"** e **"Copiar"**. A lista fica em `src/utils/hosts.js` e o `npm test` falha se algum link do LinkedIn dos recortes puder cair num quadro. Nos sites que abrem no quadro, o rodapé também oferece "Abrir em nova guia". PDFs no celular mostram um cartão com "Abrir PDF" e "Baixar", porque celulares não exibem PDF dentro da página. Vídeo, áudio e imagem do próprio site abrem num player (`<video>`, `<audio>`, `<img>`) com botão "Baixar"; enquanto um vídeo ou áudio toca, a música de fundo pausa e volta ao fechar.
- **Contador de visitantes:** via API gratuita [Abacus](https://abacus.jasoncameron.dev); configuração em `VISITORS` (`level.js`).
- **Sobre a Marina:** a miniatura da foto abre a janela com foto, apresentação, easter egg da bike e contatos.
- **Zerou:** aparece quando o último recorte é atropelado.

---

## 10. Licença

[![License: CC BY-NC-SA 4.0](https://img.shields.io/badge/License-CC%20BY--NC--SA%204.0-lightgrey.svg)](https://creativecommons.org/licenses/by-nc-sa/4.0/) Copyright © 2026 Marina Micas Jardim | marinamicas

Este projeto está licenciado sob a **Creative Commons Attribution-NonCommercial-ShareAlike 4.0 International (CC BY-NC-SA 4.0)**.

O que você pode e deve fazer:

- ✅ **Compartilhar e adaptar:** você pode copiar, redistribuir e criar modificações a partir deste código.
- 📌 **Dar os devidos créditos:** é obrigatório atribuir a autoria original a Marina Micas Jardim | marinamicas, indicar se foram feitas alterações e incluir um link para este repositório original: <https://github.com/marinamicas/portfolio>.
- 🚫 **Uso não comercial:** você não pode usar este material ou suas modificações para fins comerciais.
- 🔄 **Compartilha igual (Share Alike):** se você modificar ou criar algo baseado neste código, deverá distribuir a sua contribuição sob esta mesma licença.

Para mais detalhes, consulte o arquivo [LICENSE](./LICENSE) ou acesse o [texto oficial da licença](https://creativecommons.org/licenses/by-nc-sa/4.0/legalcode).

> A música *Murasaki* é de Daniel Micas Jardim da Silva, e as bibliotecas usadas (Three.js, cannon-es, GSAP, Vite) seguem as próprias licenças, indicadas nos pacotes do npm. No site, a licença aparece com o selo e o copyright no fim da janela **"Sobre a Marina"** (selo em `public/badges/`, que funciona off-line).
