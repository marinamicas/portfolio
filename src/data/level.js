/* ==========================================================================
   LEVEL DESIGN — configuração do mundo do jogo (as experiências ficam em arquivos próprios).

   Onde ficam os DADOS do portfólio:
   - src/data/experiencias.js → os 44 recortes das 3 ruas de Experiências (um por slide do PDF)
   - src/data/formacoes.js    → os recortes da rua Formações
   - src/data/tags.js         → grupos das etiquetas da busca por tags

   E aqui, neste arquivo, ficam:
   - PALETTE     → cores do mundo 3D (as cores das janelas/HUD ficam em styles/main.css)
   - TEXTS       → todos os textos longos (apresentação, zerou, game over, easter egg da bike…)
   - GROUPS      → categorias dos recortes (rótulo e cor do recorte provisório)
   - STREETS/ITEMS → ★ as ruas e os recortes colecionáveis, montados a partir dos arquivos acima
                   (em ordem cronológica decrescente: o mais recente primeiro)
   - ROADS/SIGNS → ruas e placas magnéticas
   - CHECKPOINTS → pontos de chegada do botão Rebobinar
   - BOUNDS      → limites do mapa
   - DEFAULT_VIEW/ZONES → enquadramentos de câmera
   - BIKE        → velocidade, curva e arraste da bike 3D (teclado e botões usam os mesmos valores)
   - LIVES       → sistema de vidas (quantas, o que tira, o que devolve)
   - END_SIGNS   → placas de fim de rota com frases poéticas
   - FOREST      → árvores e flores triangulares
   - CRITTERS    → borboletas, pássaros, coelhos e onças (as onças tiram vida)
   - SNOW        → neve de triângulos flutuantes
   - INTRO       → animação de abertura (triângulo neon + bike saindo da terra)
   - AUDIO       → música de fundo e créditos
   - PROFILE     → foto de perfil (thumbnail no HUD + foto sutil no céu)
   - PARTICLES   → rastro de partículas que a bike solta ao se mover
   - VISITORS    → contador de visitantes

   Sistema de coordenadas: o chão é o plano XZ (x = esquerda/direita, z = frente/trás).
   A bike nasce em (0, 0) olhando para -Z, ou seja, "para o fundo" do mapa.
   Valores de z mais negativos ficam mais longe do início.

   Este arquivo quase não tem lógica: o que há (ordenar os recortes e medir as ruas) só
   transforma os dados dos arquivos acima. Quem usa isso são os módulos de src/world
   (cenário, bike, recortes), src/ui (janelas) e src/main.js (orquestra).
   ========================================================================== */

import { EXPERIENCES } from './experiencias.js'
import { FORMATIONS } from './formacoes.js'

/**
 * Cores do mundo 3D. São códigos hexadecimais (#RRGGBB).
 * Ao mudar aqui, mude também o bloco :root em src/styles/main.css para
 * janelas, botões e HUD ficarem na mesma paleta.
 */
export const PALETTE = {
  black: '#0d0b10', // fundo e neblina (o mapa "some" nessa cor ao longe)
  ink: '#1a1420', // preto levemente roxo (textos sobre papel, placas)
  purple: '#6b2fd6', // cor de destaque principal
  violet: '#8f5cf7', // roxo mais claro (variação para triângulos/recortes)
  lilac: '#c9b6ff', // lilás claro (faixas da rua, partículas, detalhes)
  white: '#f5f2ea', // "branco de papel" (não é branco puro, para parecer papel)
}

/**
 * Textos longos usados nas janelas e no mundo 3D.
 * Troque só o que está entre aspas. Se o texto tiver apóstrofo ('), escreva \' ou use crases (`).
 */
export const TEXTS = {
  // Apresentação: aparece em 3D quando o recorte da Marina é atropelado (e na janela "Sobre")
  intro:
    'Sou uma profissional extrovertida, criativa e comunicativa, habilidades que têm sido fundamentais em minha trajetória de aproximadamente 6 anos como UX/UI Designer. Com uma formação sólida na área de informática, estou atualmente em busca de novos desafios no universo de dados abrangendo engenharia, ciência e análise com o objetivo de criar experiências ainda mais impactantes e otimizadas nos produtos em que atuo, unindo arte com tecnologia.',
  // Frase do horizonte, no fim das ruas
  end: 'O fim é só um começo de infinitas possibilidades onde o desafio é o combustível necessário. Poetizado por Marina Micas Jardim em 28/07/2026.',
  // Janela "Você zerou!"
  win: 'Gostou de conhecer minhas experiências profissionais? Entre em contato comigo pelos canais abaixo:',
  // Janela "Game Over!" (ao tentar fechar a aba sem 100% do inventário)
  gameOver:
    'Você não percorreu todo o caminho, mas não precisa sair de mãos vazias! Deseja tentar novamente para ver o restante da trajetória ou prefere ir direto aos meus contatos?',
  // Confirmação do botão ↺ Resetar
  resetConfirm:
    'Isso apaga todos os recortes conquistados no inventário e recomeça a partida do zero, com todos os recortes de pé de novo. Essa ação não pode ser desfeita.',
  // Pergunta "Como quer recomeçar?"
  retry:
    'Você pode apagar tudo o que conquistou e recomeçar do zero, ou manter o inventário (e os recortes já destruídos) e apenas voltar ao ponto de partida.',
  // ★ Easter egg da bicicleta: aparece na janela "Sobre a Marina" (clique na foto do canto
  //   superior esquerdo) e, uma vez por visita, como aviso logo depois do primeiro arraste da bike.
  bike: 'A escolha da bicicleta não foi por acaso: amo andar de bike!',
  // Janela "Fim das vidas" (quando as vidas chegam a zero)
  livesOver:
    'Suas vidas acabaram! Árvores e onças não perdoam ciclistas distraídos. Quer tentar de novo, ver o currículo direto ou falar comigo?',
  // Texto curto do cartão do primeiro recorte (desenhado no próprio cartão, abaixo da foto)
  introCard: 'Prazer, eu sou a Marina! Arte, tecnologia e dados pedalando juntos.',
}

/**
 * Categorias dos recortes. A chave (ex.: 'design') é usada no campo `group` de cada item.
 * - label: texto mostrado na janela, no inventário, na janela presa no chão e na busca por tags
 * - color: cor do miolo do recorte provisório (enquanto o desenho do cartão não está pronto)
 * Para criar uma categoria nova, acrescente uma linha aqui e uma rua em STREETS (logo abaixo).
 */
export const GROUPS = {
  intro: { label: 'Apresentação', color: PALETTE.purple },
  desenvolvimento: { label: 'Experiências · Desenvolvimento', color: '#2b1a4a' },
  design: { label: 'Experiências · UX/UI Design', color: PALETTE.purple },
  diversos: { label: 'Experiências · Diversos', color: PALETTE.violet },
  formacoes: { label: 'Formações', color: PALETTE.ink },
}

/* ==========================================================================
   RUAS E RECORTES

   Os recortes NÃO são mais escritos à mão aqui: eles vêm dos arquivos de dados
   (src/data/experiencias.js e src/data/formacoes.js) e o jogo os distribui sozinho
   pelas ruas em ordem cronológica DECRESCENTE: o mais recente perto da entrada (bifurcação)
   e o mais antigo no fim da rua.
   Para mudar o espaçamento ou a posição de uma rua, mexa em STREETS.
   ========================================================================== */

/**
 * Tamanho e proporção dos cartões 3D das experiências e formações (todos iguais).
 * - width:  largura no mundo, em metros (aumente para cartões maiores e mais legíveis de longe)
 * - unitW/unitH: proporção do desenho (utils/cards.js desenha o cartão numa grade de 285 × 540 unidades)
 */
export const CARD = { width: 2.4, unitW: 285, unitH: 540 }
/** [largura, altura] em metros dos cartões das ruas. */
const CARD_SIZE = [CARD.width, (CARD.width * CARD.unitH) / CARD.unitW]
/** Cartão do primeiro recorte ("Sobre", com a foto de perfil): canvas 570 × 1200, mais alto que os outros. */
const PROFILE_CARD_SIZE = [CARD.width, (CARD.width * 600) / 285]

/**
 * Cada rua: x (posição lateral), startZ (onde fica o 1º recorte, o MAIS RECENTE) e step (metros entre dois recortes).
 * O comprimento da rua se ajusta sozinho à quantidade de recortes do grupo.
 * Para a bike chegar antes ao fim de uma rua, diminua o `step`.
 */
export const STREETS = {
  desenvolvimento: { x: -46, startZ: -96, step: 18, label: 'Desenvolvimento' },
  design: { x: -30, startZ: -96, step: 18, label: 'UX/UI Design' },
  diversos: { x: -14, startZ: -96, step: 18, label: 'Diversos' },
  formacoes: { x: 30, startZ: -84, step: 24, label: 'Formações' },
}
/** Metros de rua livre depois do último recorte (onde fica a placa de fim de rota). */
const STREET_TAIL = 30

/**
 * Cria o texto curto do cartão a partir do 1º parágrafo: tira os links [texto](url) e corta em
 * ~150 caracteres sem quebrar palavra. Usado só quando a experiência não tem `summary`.
 * @param {string} text parágrafo (pode ter links no formato [texto](url))
 * @returns {string}
 */
function makeSummary(text = '') {
  const plain = text.replace(/\[([^\]]+)\]\([^)\s]+\)/g, '$1')
  if (plain.length <= 150) return plain
  return `${plain.slice(0, 150).replace(/\s+\S*$/, '')}…`
}

/**
 * Converte uma experiência/formação dos arquivos de dados no "item" que o jogo usa e o posiciona na rua.
 * Estrutura final de um item (o que os outros módulos recebem):
 * {
 *   id, group, kind,          // kind: 'experiencia' | 'formacao' | 'intro'
 *   section, streetLabel,     // section: lista do inventário/resumo ('intro' | 'experiencias' | 'formacoes'); streetLabel: nome da rua
 *   sort, slide,              // AAAA-MM-DD e nº do slide: definem a ordem cronológica decrescente
 *   title, short, date,       // short = título do cartão 3D; date = texto da data
 *   subtitle,                 // (igual à data) usado pelo recorte provisório e pelo inventário
 *   tags: [..],               // etiquetas da busca por tags
 *   cover, emblem,            // imagem de capa (src/assets/covers) ou texto do emblema desenhado
 *   body,                     // texto curto: cartão, janela e janela presa no chão
 *   paragraphs: [..],         // texto completo da página "Saiba Mais" ([texto](url) vira link)
 *   links: [{label,url}],     // botões do slide, na página "Saiba Mais"
 *   related: [ids],           // atalhos para outras experiências
 *   position: [x, z], size: [largura, altura],
 * }
 * @param {object} e registro de EXPERIENCES ou FORMATIONS
 * @param {'experiencia'|'formacao'} kind tipo do registro
 * @param {number} index posição (0, 1, 2…) dentro da rua
 */
function toItem(e, kind, index) {
  const street = STREETS[e.group]
  return {
    id: e.id,
    group: e.group,
    kind,
    section: kind === 'formacao' ? 'formacoes' : 'experiencias', // as 3 ruas de Experiências formam UMA lista nas janelas
    streetLabel: street.label, // 'Desenvolvimento', 'UX/UI Design', 'Diversos' ou 'Formações'
    slide: e.slide ?? null,
    sort: e.sort, // AAAA-MM-DD: guardado no item para quem precisa reordenar (ex.: a lista da busca por tags)
    title: e.title,
    short: e.short ?? e.title,
    date: e.date,
    subtitle: e.date,
    institution: e.institution ?? null,
    tags: e.tags ?? [],
    cover: e.cover ?? null,
    emblem: e.emblem ?? null,
    body: e.summary ?? makeSummary(e.paragraphs?.[0]),
    paragraphs: e.paragraphs ?? [],
    links: e.links ?? [],
    related: e.related ?? [],
    position: [street.x, street.startZ - index * street.step],
    size: CARD_SIZE,
  }
}

/**
 * ★ ORDEM CRONOLÓGICA DECRESCENTE: do mais recente para o mais antigo (campo `sort`, AAAA-MM-DD).
 * É a ordem de TODAS as experiências e formações: na rua (o mais recente fica logo na bifurcação
 * e o mais antigo no fim da rua), no inventário, no resumo, na busca por tags e nos atalhos
 * "←" / "→" da página "Saiba Mais".
 * Datas iguais seguem a ordem dos slides do PDF original (slide de número menor primeiro);
 * sem slide (as formações), vale a ordem em que foram escritas no arquivo de dados.
 * Serve para registros dos arquivos de dados e para itens do jogo (ambos têm `sort` e `slide`).
 * Para voltar à ordem do mais antigo para o mais novo, troque `b` por `a` no `localeCompare`
 * e inverta a ordem dos slides no desempate.
 * @param {{sort?: string, slide?: number|null}} a
 * @param {{sort?: string, slide?: number|null}} b
 * @returns {number} negativo se `a` vem antes de `b`
 */
export const mostRecentFirst = (a, b) => (b.sort ?? '').localeCompare(a.sort ?? '') || (a.slide ?? 0) - (b.slide ?? 0)

/**
 * Monta os itens de uma rua: filtra o grupo, ordena do mais recente ao mais antigo e posiciona
 * (índice 0 = o mais recente, o mais próximo da bifurcação).
 * @param {object[]} list registros dos arquivos de dados
 * @param {string} group chave do grupo (ex.: 'design')
 * @param {'experiencia'|'formacao'} kind
 */
const streetItems = (list, group, kind) =>
  list
    .filter((e) => e.group === group)
    .sort(mostRecentFirst)
    .map((e, i) => toItem(e, kind, i))

/**
 * ★ Lista de recortes (objetos do jogo). Para adicionar, editar ou remover recortes das ruas,
 * mexa nos arquivos de dados (src/data/experiencias.js e formacoes.js): o inventário, a porcentagem,
 * a busca por tags, o tamanho das ruas e o "zerou" se ajustam sozinhos.
 * Ruas (x): -46 Desenvolvimento, -30 UX/UI Design, -14 Diversos, 30 Formações.
 * Ordem da lista: apresentação, depois TODAS as experiências juntas (do mais recente ao mais antigo, qualquer
 * que seja a rua) e por fim as formações (também do mais recente ao mais antigo).
 */
export const ITEMS = [
  // FASE 1 — apresentação (na rua de entrada, antes da bifurcação).
  // Cartão desenhado pelo jogo com a foto de perfil. Ao ser atropelado abre a janela "Sobre a Marina";
  // depois a janela fica presa no chão como os outros.
  {
    id: 'intro',
    group: 'intro',
    kind: 'intro',
    section: 'intro',
    streetLabel: '',
    title: 'Marina Micas Jardim',
    short: 'Marina Micas Jardim',
    subtitle: 'Sobre',
    date: '',
    tags: [],
    cover: null,
    emblem: null,
    position: [0, -16],
    size: PROFILE_CARD_SIZE,
    card: 'profile', // desenha o cartão com a foto de perfil (só este recorte usa)
    opens: 'profile', // ao atropelar abre a janela "Sobre a Marina" em vez da janela padrão
    body: TEXTS.intro,
    paragraphs: [],
    related: [],
    links: [{ label: 'Ver currículo', url: './docs/curriculo-marina-micas.pdf' }],
  },
  // FASE 2 — Experiências (3 ruas, a partir da encruzilhada) e Formações (rua à direita).
  // As experiências das 3 ruas ficam JUNTAS e em ordem cronológica decrescente (a posição na rua de cada uma
  // já foi calculada em toItem, então misturar a ordem da lista não muda o mapa): é a ordem do inventário e do resumo.
  ...['desenvolvimento', 'design', 'diversos'].flatMap((g) => streetItems(EXPERIENCES, g, 'experiencia')).sort(mostRecentFirst),
  ...streetItems(FORMATIONS, 'formacoes', 'formacao'),
]

/**
 * Listas únicas do inventário e do resumo: as 3 ruas de Experiências aparecem juntas, numa só lista do mais
 * recente ao mais antigo (a rua de cada uma vem escrita no item); as Formações têm a lista delas.
 * A chave é o campo `section` de cada item de ITEMS.
 */
export const LIST_SECTIONS = {
  intro: { label: 'Apresentação' },
  experiencias: { label: 'Experiências' },
  formacoes: { label: 'Formações' },
}

/** Itens de uma rua, na ordem em que aparecem (do início ao fim da rua: do mais recente ao mais antigo). */
export const itemsOfStreet = (group) => ITEMS.filter((it) => it.group === group)

/**
 * z onde cada rua termina: último recorte + STREET_TAIL metros.
 * Ex.: { desenvolvimento: -198, design: -414, diversos: -504, formacoes: -165 }
 */
export const STREET_END = Object.fromEntries(
  Object.entries(STREETS).map(([key, s]) => [key, s.startZ - s.step * (Math.max(1, itemsOfStreet(key).length) - 1) - STREET_TAIL]),
)
/** z do fim da rua mais longa: o horizonte, os limites e a floresta se ajustam a ele. */
const MAP_END_Z = Math.min(...Object.values(STREET_END))

/** Largura das ruas, em metros. Afeta o desenho da rua e o lado onde a janela presa no chão fica. */
export const ROAD_WIDTH = 7

/**
 * Ruas: cada linha é um segmento reto [[x1, z1], [x2, z2]].
 * O cenário desenha um plano por segmento; as funções nearRoad() (helpers.js) e o traçado
 * de rotas (core/route.js) usam esta lista. As pontas finais acompanham STREET_END.
 * Se mover uma rua, mova também a entrada dela em STREETS e as SIGNS dela.
 */
export const ROADS = [
  [[0, 8], [0, -34]], // início → bifurcação
  [[0, -34], [-30, -62]], // rua Experiências
  [[-30, -62], [-46, -78]], [[-46, -78], [-46, STREET_END.desenvolvimento]], // Desenvolvimento
  [[-30, -62], [-30, STREET_END.design]], // UX/UI Design
  [[-30, -62], [-14, -78]], [[-14, -78], [-14, STREET_END.diversos]], // Diversos
  [[0, -34], [30, -62]], [[30, -62], [30, STREET_END.formacoes]], // rua Formações
]

/**
 * Placas magnéticas: ao passar perto sem virar, a bike é puxada suavemente para `pull`.
 * - label: texto do recorte provisório (a placa é desenhada pelo jogo; se existir a imagem, ela vale)
 * - x, z:  posição do poste
 * - image: recorte opcional dentro de src/assets/cutouts/ (null = placa desenhada pelo jogo)
 * - pull:  [x, z] do ponto para onde a placa "puxa" a bike (normalmente o começo da rua)
 */
export const SIGNS = [
  { label: '← Experiências', x: -3, z: -46, image: 'signs/experiencias.webp', pull: [-14, -47] },
  { label: 'Formações →', x: 3, z: -46, image: 'signs/formacoes.webp', pull: [14, -47] },
  { label: STREETS.desenvolvimento.label, x: -51, z: -84, image: 'signs/desenvolvimento.webp', pull: [-46, -86] },
  { label: STREETS.design.label, x: -35, z: -84, image: 'signs/design.webp', pull: [-30, -86] },
  { label: STREETS.diversos.label, x: -19, z: -84, image: 'signs/diversos.webp', pull: [-14, -86] },
]

/**
 * Pontos de chegada do botão Rebobinar. `heading` é a direção da bike em radianos
 * (0 = olhando para -Z, ou seja, para o fundo do mapa).
 */
export const CHECKPOINTS = {
  start: { x: 0, z: 0, heading: 0 }, // início do portfólio
  fork: { x: 0, z: -30, heading: 0 }, // logo antes da bifurcação das placas
}

/** Limites do mapa em metros: a bike e a câmera não passam daqui (acompanham a rua mais longa). */
export const BOUNDS = { minX: -110, maxX: 110, minZ: MAP_END_Z - 30, maxZ: 30 }

/**
 * Enquadramento padrão da câmera, em relação à bike:
 * - offset: onde a câmera fica (x = lado, y = altura, z = atrás). Aumente y/z para ver de mais longe.
 * - look:   para onde ela olha (deslocamento a partir da bike)
 * O zoom do jogador multiplica o `offset` (ver CameraRig.js).
 */
export const DEFAULT_VIEW = { offset: { x: 8, y: 12, z: 15 }, look: { x: 0, y: 1, z: -3 } }

/**
 * Zonas do mapa: quando a bike entra na área de `test`, a câmera muda para `view`
 * (animada pelo GSAP) e, se houver `message`, um aviso aparece. Saindo da zona, volta a DEFAULT_VIEW.
 * `test` recebe a posição da bike (p.x, p.z) e devolve true/false.
 */
export const ZONES = [
  {
    id: 'fork',
    test: (p) => Math.hypot(p.x, p.z + 40) < 14, // círculo de 14 m ao redor de (0, -40)
    view: { offset: { x: 0, y: 22, z: 20 }, look: { x: 0, y: 0, z: -8 } },
    message: 'Bifurcação: Experiências à esquerda, Formações à direita.',
  },
  {
    id: 'crossroad',
    test: (p) => Math.hypot(p.x + 30, p.z + 72) < 15, // círculo de 15 m ao redor de (-30, -72)
    view: { offset: { x: 0, y: 24, z: 22 }, look: { x: 0, y: 0, z: -10 } },
    message: `Encruzilhada: ${STREETS.desenvolvimento.label}, ${STREETS.design.label} ou ${STREETS.diversos.label}?`,
  },
  {
    id: 'horizon',
    // fim de cada rua (últimos 25 m): câmera baixa olhando para o horizonte
    test: (p) => Object.entries(STREETS).some(([key, s]) => Math.abs(p.x - s.x) < 12 && p.z < STREET_END[key] + 25),
    view: { offset: { x: 0, y: 6, z: 20 }, look: { x: 0, y: 7, z: -40 } },
  },
]


/* ==========================================================================
   PILOTO AUTOMÁTICO E ROTA DA BUSCA POR TAGS (src/core/route.js e src/world/autopilot.js)
   ----------------------------------------------------------------------------
   Ao escolher tags, o jogo traça uma rota pelas ruas passando por cima de todos os recortes
   ligados a elas. No piloto automático a bike percorre essa rota sozinha, usando os mesmos
   controles do teclado (velocidade, curva e arrancada vêm de BIKE, logo abaixo).
   ========================================================================== */
export const AUTOPILOT = {
  cruiseSpeed: 13, // m/s em reta (BIKE.maxSpeed = 10; acima disso a bike liga o turbo sozinha)
  turnSpeedFactor: 0.8, // quão perto do limite físico de curva a bike vai (menor = curvas mais lentas e seguras)
  lookahead: [3.5, 7], // m: distância do ponto que a bike "persegue" à frente na rota [mín, máx]
  detour: 2.8, // m: quanto a bike desvia para o lado para contornar um recorte NÃO escolhido na rua
  returnLane: 2.0, // m: no caminho de volta a bike anda deslocada para a direita (como numa mão dupla); é também o raio do retorno em "U"
  overshoot: 14, // m: quanto a bike segue depois do último recorte de um ramo antes de voltar ou parar
  cornerRadius: 12, // m: suavização das esquinas da rota (maior = curvas mais abertas)
}

/* ==========================================================================
   BIKE 3D — direção, velocidade e precisão (src/world/bike.js)
   ----------------------------------------------------------------------------
   Teclado e botões na tela escrevem no MESMO objeto `input` (core/input.js), então
   usam exatamente estes números: a precisão dos dois é idêntica por construção.
   Ângulos em radianos (π ≈ 3,14 = meia-volta). Velocidades em metros por segundo.
   ========================================================================== */
export const BIKE = {
  maxSpeed: 10, // m/s pedalando normal (▲ / W / seta para cima)
  boostSpeed: 16, // m/s com turbo (⚡ / Shift)
  reverseFactor: 0.4, // ré = 40% da velocidade máxima (▼ / S / seta para baixo)
  accel: 6, // quão rápido chega na velocidade (maior = arranca mais rápido)
  brake: 9, // quão rápido para ao soltar (maior = freia mais rápido)
  turnRate: 2.4, // rad/s de curva em movimento (◀ ▶ / A D / setas laterais)
  pivotFactor: 0.45, // parada, a bike ainda gira no lugar a 45% da curva (ajuste fino de direção)
  turnSmoothing: 14, // suavidade ao começar/parar de virar (maior = resposta mais seca)
  // Arrastar a bike com o dedo/mouse (só quando os botões na tela estão ocultos):
  // a bike pedala na direção do ponto apontado; a câmera a acompanha.
  drag: {
    speedPerMeter: 2.2, // velocidade = distância até o dedo × este valor…
    maxSpeed: 12, // …limitada a este máximo (m/s)
    deadZone: 0.6, // m: com o dedo a menos disso da bike, ela para
    turnRate: 9, // rad/s: quão rápido a bike vira para o lado do dedo
  },
}

/* ==========================================================================
   VIDAS
   ========================================================================== */
export const LIVES = {
  start: 6, // vidas ao começar (e máximo que dá para ter)
  treeDamage: 1, // vidas perdidas ao bater numa árvore
  jaguarDamage: 1, // vidas perdidas ao encostar numa onça
  cutoutHeal: 1, // vidas recuperadas ao explodir um recorte (nunca passa de `start`)
  invulnerableSeconds: 1.6, // depois de perder vida, a bike pisca e fica imune por este tempo
}

/* ==========================================================================
   FRASE DO HORIZONTE EM NEON (TEXTS.end, flutuando no fim das ruas, sem fundo)
   Desenhada em src/world/environment.js (buildHorizon).
   ========================================================================== */
export const HORIZON_NEON = {
  text: '#f4eeff', // miolo das letras (quase branco, como o tubo de neon aceso)
  glow: '#a66bff', // cor do brilho em volta (roxo neon). Ex.: '#39ff88' verde, '#ff4fd8' rosa
  pulse: true, // true = o brilho "respira" devagar; false = brilho fixo
}

/* ==========================================================================
   PLACAS DE FIM DE ROTA (uma no fim de cada rua)
   - x, z: posição (metros). Ficam 5 m antes do fim da rua (STREET_END).
   - route: nome da rota (aparece em destaque na placa)
   - text:  frase poética da placa
   ========================================================================== */
export const END_SIGNS = [
  { route: STREETS.desenvolvimento.label, x: STREETS.desenvolvimento.x, z: STREET_END.desenvolvimento + 5, text: 'Aqui termina o código, mas não a curiosidade: cada linha escrita é ponte para a próxima pergunta.' },
  { route: STREETS.design.label, x: STREETS.design.x, z: STREET_END.design + 5, text: 'Toda forma bonita nasceu de alguém que parou para escutar. Fim da rota, começo do olhar.' },
  { route: STREETS.diversos.label, x: STREETS.diversos.x, z: STREET_END.diversos + 5, text: 'Como a tulipa, única em cada caule: caminhos diferentes florescem melhor juntos.' },
  { route: STREETS.formacoes.label, x: STREETS.formacoes.x, z: STREET_END.formacoes + 5, text: 'O estudo não tem linha de chegada: cada diploma é só uma página virada no caderno da vida.' },
]

/* ==========================================================================
   FLORESTA TRIANGULAR (src/world/forest.js)
   As árvores TÊM colisão: a bike para nelas e perde vida (LIVES.treeDamage).
   A área e as quantidades acompanham o comprimento do mapa (a rua mais longa), mantendo a
   mesma densidade do mapa original (230 árvores e 420 flores em 216 m de comprimento).
   ========================================================================== */
const FOREST_MIN_Z = MAP_END_Z - 25
const FOREST_LENGTH_RATIO = (26 - FOREST_MIN_Z) / 216 // quantas vezes o mapa ficou maior que o original
export const FOREST = {
  trees: Math.round(230 * FOREST_LENGTH_RATIO * 0.85), // quantidade de árvores (menos = mais leve no celular)
  flowers: Math.round(420 * FOREST_LENGTH_RATIO * 0.85), // quantidade de flores (só enfeite, sem colisão)
  roadClearance: 5.6, // m: distância mínima do centro da rua até uma árvore (a rua tem ROAD_WIDTH = 7 de largura)
  area: { minX: -105, maxX: 95, minZ: FOREST_MIN_Z, maxZ: 26 }, // retângulo onde a floresta é plantada
  treeHeight: [3.2, 7.5], // altura das árvores em metros [mín, máx]
  hitRadius: 0.75, // m: raio do tronco para contar a batida
  canopyColors: ['#2f6b4f', '#3f8a5f', '#235443', '#5b9e6a', '#6b2fd6', '#8f5cf7'], // copas: verdes + toques do roxo da marca
  trunkColor: '#4a3426',
  flowerColors: ['#c9b6ff', '#f5f2ea', '#ff7eb6', '#ffd166', '#8f5cf7'],
}

/* ==========================================================================
   BICHOS TRIANGULARES (src/world/critters.js)
   - butterflies, birds, rabbits: quantidade (só enfeite)
   - jaguars: cada onça anda de um ponto `from` [x, z] a um ponto `to` e volta, a `speed` m/s.
     Encostar numa onça tira LIVES.jaguarDamage. Elas cruzam as ruas entre dois recortes.
     São geradas pelas ruas: uma onça a cada 4 recortes (a primeira entre o 2º e o 3º), sempre no
     meio do vão entre dois cartões, para nunca ficarem em cima de um recorte.
   ========================================================================== */
const JAGUAR_SPEEDS = [3.2, 3.6, 3, 3.4] // velocidades alternadas (m/s)
/** Gera as onças que cruzam uma rua: uma a cada 4 recortes, 9 m para cada lado do centro da rua. */
function jaguarsOf(key) {
  const s = STREETS[key]
  const n = itemsOfStreet(key).length
  const list = []
  for (let i = 1; i < n - 1; i += 4) {
    const z = s.startZ - s.step * i - s.step / 2 // meio do vão entre o recorte i e o i + 1
    list.push({ from: [s.x - 9, z], to: [s.x + 9, z], speed: JAGUAR_SPEEDS[(list.length + key.length) % JAGUAR_SPEEDS.length] })
  }
  return list
}

export const CRITTERS = {
  butterflies: Math.round(26 * FOREST_LENGTH_RATIO * 0.7),
  birds: Math.round(12 * FOREST_LENGTH_RATIO * 0.7),
  rabbits: Math.round(10 * FOREST_LENGTH_RATIO * 0.7),
  jaguarHitRadius: 1.3, // m
  jaguars: Object.keys(STREETS).flatMap(jaguarsOf),
}


/* ==========================================================================
   NEVE (src/world/snow.js): os triângulos que flutuavam viraram flocos caindo.
   Ficam numa "caixa" em volta da câmera, então sempre há neve na tela.
   ========================================================================== */
export const SNOW = {
  count: 280, // quantidade de flocos
  opacity: 0.28, // transparência (baixa para não atrapalhar a visão)
  size: [0.12, 0.32], // tamanho dos flocos em metros [mín, máx]
  fallSpeed: [0.6, 1.6], // m/s de queda [mín, máx]
  box: { x: 70, y: 26, z: 70 }, // tamanho da caixa de neve em volta da câmera (metros)
}

/* ==========================================================================
   ABERTURA (src/world/intro.js): triângulo neon desenhado no chão e a bike
   saindo da terra de dentro dele. Depois aparece a janela de instruções.
   ========================================================================== */
export const INTRO = {
  triangleRadius: 2.8, // m: distância do centro até cada ponta do triângulo
  drawSeconds: 1.5, // tempo para desenhar os 3 lados
  riseSeconds: 1.2, // tempo da bike subindo da terra
  neonColor: '#c9b6ff', // cor do neon (lilás)
  glowColor: '#8f5cf7', // cor do brilho em volta
}

/* ==========================================================================
   ÁUDIO (src/ui/audio.js)
   O arquivo fica em public/ (copiado para a raiz do site publicado).
   Navegadores bloqueiam som automático até o primeiro toque/clique: nesse caso a
   música começa no primeiro gesto do visitante (por exemplo, o botão "Começar").

   Volume "ambiente": o arquivo public/som.mp3 foi tratado (ffmpeg) para ficar ~10 dB mais baixo que
   o original (de -8,3 para -18,3 LUFS, mais ou menos metade do volume percebido) e soar como música de
   fundo, que não cobre a leitura. Além disso, `volume` abaixo é o controle do jogo: 0.30 = ambiente;
   0.15 = quase sussurro; 0.50 = mais presente. O tratamento também tirou o sub-grave abaixo de ~35 Hz e
   os chiados de codificação acima de ~12 kHz (ruídos que alto-falantes pequenos distorcem), cortou o
   silêncio do começo e do fim do arquivo (para a música repetir sem "buraco") e guardou o título e o autor
   no arquivo. O arquivo original continua no histórico do Git (commits antigos), se um dia quiser voltar.
   ========================================================================== */
export const AUDIO = {
  file: 'som.mp3', // arquivo dentro de public/
  volume: 0.30, // 0 a 1 (volume do jogo, em cima do volume já reduzido do arquivo)
  credit: 'Murasaki - música instrumental de Daniel Micas Jardim da Silva', // autor da música (aparece no botão de som)
}

/* ==========================================================================
   Foto de perfil: thumbnail no HUD + foto sutil no "céu"
   ----------------------------------------------------------------------------
   Coloque a foto em src/assets/images/ com o nome indicado em `image`.
   Enquanto o arquivo não existir, o jogo gera um retrato provisório que mostra
   onde os olhos são esperados (ajuda a calibrar `eyes`).

   Como funciona a ancoragem dos olhos (src/ui/profile.js):
   - `eyes`   = onde os olhos estão NA FOTO, em fração (0 = esquerda/topo, 1 = direita/base).
   - `anchor` = onde os olhos devem ficar NA TELA, também em fração da janela.
   A foto é ampliada o mínimo necessário para cobrir a tela inteira mantendo os
   olhos exatamente no ponto `anchor`. Como a camada é fixa na janela (não no
   mundo 3D), pan, zoom e redimensionamento nunca tiram os olhos da tela.
   Dica: abra o site com ?olhos no fim do endereço (ex.: http://localhost:5173/?olhos)
   para ver uma mira no ponto dos olhos e ajustar `eyes` até ela ficar sobre eles.
   ========================================================================== */
export const PROFILE = {
  image: 'profile.jpeg', // arquivo dentro de src/assets/images/ (jpg, jpeg, png, webp ou avif)
  name: 'Marina Micas Jardim',
  alt: 'Foto de Marina Micas Jardim', // texto alternativo (acessibilidade e SEO)
  eyes: { x: 0.46, y: 0.4 }, // posição dos olhos NA FOTO (fração da largura e da altura)
  anchor: { x: 0.5, y: 0.3 }, // posição dos olhos NA TELA (0.3 = a 30% da altura, abaixo do HUD do topo)
  sky: {
    opacity: 0.18, // 0 = invisível, 1 = foto normal. Valores de 0.15 a 0.3 ficam sutis.
    fadeFrom: 0.45, // a partir desta fração da altura da tela a foto começa a sumir…
    fadeTo: 0.85, // …e aqui já está totalmente transparente (deixa o chão limpo)
    blend: 'screen', // modo de mistura CSS: 'screen' só clareia áreas escuras (efeito de fundo); 'normal' = sobreposição comum
  },
}

/* ==========================================================================
   Partículas da bicicleta (rastro de "poeira de papel" brilhante)
   ----------------------------------------------------------------------------
   Enquanto a bike se move (arrastada ou pelo teclado) ela solta partículas
   atrás de si. Cada partícula nasce com um tamanho e vai encolhendo e ficando
   transparente até sumir. Tudo é desenhado em uma única malha THREE.Points,
   então o custo é baixo mesmo no celular. Lógica em src/world/particles.js.
   ========================================================================== */
export const PARTICLES = {
  enabled: true, // false desliga o efeito por completo
  max: 220, // quantidade máxima de partículas vivas ao mesmo tempo (memória reservada de uma vez)
  perMeter: 8, // partículas soltas por metro percorrido (mais = rastro mais denso)
  minSpeed: 1.5, // m/s: abaixo disso a bike não solta partículas (parada ou quase)
  maxPerFrame: 14, // teto por quadro: um arraste muito rápido não cria centenas de uma vez
  life: [0.5, 1.2], // segundos de vida de cada partícula [mínimo, máximo]
  size: [0.22, 0.55], // tamanho inicial em metros [mínimo, máximo]; encolhe até zero
  spread: 0.45, // dispersão lateral ao nascer, em metros
  behind: [0.2, 0.9], // distância atrás da bike onde nascem, em metros [mínimo, máximo]
  rise: [0.3, 1.1], // velocidade para cima em m/s [mínimo, máximo] (poeira subindo)
  push: 1.2, // velocidade para trás, em m/s (segue o sentido contrário do movimento)
  drag: 2.2, // freio do movimento: maior = a partícula para mais rápido
  colors: [PALETTE.lilac, PALETTE.white, PALETTE.violet, PALETTE.purple], // sorteadas por partícula
  additive: true, // true = brilho somado (sparkle luminoso); false = papel opaco comum
}

/*
  Contador de visitantes (serviço gratuito Abacus: https://abacus.jasoncameron.dev).
  - since:     data de início exibida ("desde DD/MM/AAAA"), no formato AAAA-MM-DD
  - namespace: nome único deste site no serviço (troque se quiser zerar a contagem)
  - keys:      nomes dos dois contadores dentro do namespace
  Para ZERAR: troque o namespace por um nome novo (ex.: com a data) e ajuste `since`.
  A marca "este aparelho já foi contado" também é por namespace, então todo mundo volta a contar como único.
*/
export const VISITORS = {
  since: '2026-10-22', // contagem zerada em 22/10/2026
  namespace: 'marinamicas-portfolio-2026-10-22',
  keys: { unique: 'visitantes-unicos', views: 'visualizacoes' },
}