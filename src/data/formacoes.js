/* ==========================================================================
   FORMAÇÕES — os recortes da rua "Formações"

   Cada objeto abaixo vem de UM slide do arquivo "Minhas experiências | Formações - Marina Micas"
   (.pptx): a imagem do diploma/certificado (à esquerda do slide) vira a CAPA, e o texto, o
   período e os botões "Site oficial / GitHub…" (à direita e no alto do slide) viram os campos abaixo.
   O PDF do diploma de cada curso fica em public/docs/diplomas/ e é ligado ao curso pelo botão
   "Diploma (PDF)" em `links` (aparece na página "Saiba Mais" do curso).

   Mesma estrutura das experiências (src/data/experiencias.js). Este arquivo só tem dados
   (nenhuma lógica): o jogo desenha o cartão 3D, a janela, a janela presa no chão e a página
   "Saiba Mais" a partir do que está escrito aqui.

   Campos:
   - id:          único, sem espaços/acentos (vira #/saiba-mais/<id>)
   - group:       sempre 'formacoes'
   - title:       curso (título do cartão e da página "Saiba Mais")
   - short:       (opcional) título curto do cartão 3D, para títulos muito longos
   - institution: instituição (aparece na página "Saiba Mais")
   - date:        período como aparece no slide (texto livre)
   - sort:        AAAA-MM-DD (use o fim do curso) só para ordenar: o jogo mostra do mais recente ao mais antigo
                  (ordem cronológica decrescente). A ordem dos registros neste arquivo NÃO importa.
   - cover:       imagem de capa em src/assets/covers/ (a imagem do diploma no slide).
                  Sem capa (null), o jogo desenha um emblema com o texto de `emblem`.
   - emblem:      (só sem capa) texto grande do emblema desenhado, normalmente a sigla da instituição
   - summary:     texto curto do cartão, da janela e da janela presa no chão
   - tags:        etiquetas da busca por tags (a 1ª é a categoria "Formações" e a última é o ano de conclusão)
   - paragraphs:  texto completo (aceita [texto](https://endereço) e [texto](#/saiba-mais/<id>) para links)
   - links:       botões da página "Saiba Mais": os links do slide + o diploma em PDF
                  (endereço do diploma: './docs/diplomas/<arquivo>.pdf', arquivo em public/docs/diplomas/)
   - related:     ids de experiências relacionadas (aparecem como atalhos em "Saiba Mais")

   Para adicionar, editar ou remover formações, veja o passo a passo no README.md (seção 6.6).
   ========================================================================== */

export const FORMATIONS = [
  {
    id: 'edu-faeterj-sistemas-de-informacao',
    group: 'formacoes',
    title: 'Tecnólogo em Sistemas de Informação',
    institution: 'FAETERJ-Rio',
    date: '2003 – 2009',
    sort: '2009-12-31',
    cover: 'edu-faeterj-sistemas-de-informacao.webp',
    summary: 'Graduação com foco em análise de sistemas; o TCC foi a informatização da agenda de uma clínica médica em Visual Basic.',
    tags: ['Formações', 'Sistemas de Informação', 'Informática', 'Análise de sistemas', 'Visual Basic', 'TCC', 'Jornal universitário', 'Comunicação', 'FAETERJ', '2009'],
    paragraphs: [
      'Participei na criação e edição de um jornal que circulava dentro da faculdade com assuntos pertinentes aos cursos ofertados.',
      'A graduação teve foco em análise de sistemas e o meu TCC foi sobre a informatização de uma agenda de marcação para uma clínica médica da região feito em Visual basic.',
    ],
    links: [
      { label: 'Site oficial', url: 'https://www.faeterj-prc.faetec.rj.gov.br/' },
      { label: 'Diploma (PDF)', url: './docs/diplomas/diploma-tecnologo-sistemas-de-informacao-faeterj-rio.pdf' },
    ],
    related: [],
  },
  {
    id: 'edu-feuc-licenciatura-em-computacao',
    group: 'formacoes',
    title: 'Licenciatura em Computação',
    institution: 'FEUC',
    date: '2011 – 2012',
    sort: '2012-12-31',
    cover: 'edu-feuc-licenciatura-em-computacao.webp',
    summary: 'Licenciatura em um ano, como complemento da graduação anterior; ministrei dois mini-cursos de animação com Flash na XI FEUCTEC.',
    tags: ['Formações', 'Computação', 'Licenciatura', 'Educação', 'Docência', 'Minicurso', 'Flash', 'Animação', 'FEUC', '2012'],
    paragraphs: [
      'Ministrei dois mini-cursos de animação com Flash durante o período da XI FEUCTEC dentro da própria instituição. Os dois mini-cursos foram: [Criação de Banner Interativo com Flash](#/saiba-mais/ux-banner-interativo-flash); e [Animações com Flash para a criação de pré-home](#/saiba-mais/ux-pre-home-flash).',
      'Essa graduação foi realizada em um ano porque foi um complemento, pois já possuía [graduação de informática com a titulação de tecnólogo](#/saiba-mais/edu-faeterj-sistemas-de-informacao), e nesta fiz com licenciatura.',
    ],
    links: [
      { label: 'Site oficial', url: 'https://www.feuc.br/feuc' },
      { label: 'Diploma (PDF)', url: './docs/diplomas/diploma-licenciatura-em-computacao-feuc.pdf' },
    ],
    related: ['ux-banner-interativo-flash', 'ux-pre-home-flash'],
  },
  {
    id: 'edu-puc-minas-ia-e-aprendizagem-de-maquina',
    group: 'formacoes',
    title: 'Pós-graduação em Inteligência Artificial e Aprendizagem de Máquina',
    short: 'Pós em IA e Aprendizagem de Máquina',
    institution: 'PUC Minas',
    date: '2020 – 2022',
    sort: '2022-05-26',
    cover: 'edu-puc-minas-ia-e-aprendizagem-de-maquina.webp',
    summary: 'Rede Neural FFNN em Python para prever o volume útil do reservatório de Funil (RJ) com base em variáveis climáticas.',
    tags: ['Formações', 'IA', 'Machine Learning', 'Dados', 'Pós-graduação', 'PUC Minas', 'Feed-forward Neural Network', 'Python', 'TensorFlow', 'Keras', 'Scikit-learn', 'Pandas', 'Sustentabilidade', 'TCC', '2022'],
    paragraphs: [
      'Desenvolvi uma [Rede Neural de Alimentação Direta (FFNN)](#/saiba-mais/dev-redes-neurais-ffnn) em Python (Pandas, Scikit-learn, TensorFlow e Keras) para prever o volume útil do reservatório de Funil (RJ) com base em variáveis climáticas e apoiar o planejamento hídrico contra o uso do volume morto. Conduzi todo o pipeline de dados — desde a coleta e o tratamento de 5.891 registros históricos do INMET e da ANA até a modelagem preditiva — atingindo 37% de eficiência na explicação da variância do volume útil e consolidando o projeto em repositório aberto no GitHub.',
    ],
    links: [
      { label: 'Site oficial', url: 'https://www.pucminas.br/destaques/Paginas/default.aspx' },
      { label: 'GitHub Pages', url: 'https://meusestudos.github.io/RedesNeuraisFFNN/' },
      { label: 'GitHub', url: 'https://github.com/MeusEstudos/RedesNeuraisFFNN' },
      { label: 'Certificado (PDF)', url: './docs/diplomas/certificado-pos-ia-aprendizagem-de-maquina-puc-minas.pdf' },
    ],
    related: ['dev-redes-neurais-ffnn'],
  },
]
