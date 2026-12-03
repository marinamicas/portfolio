/* ==========================================================================
   FORMAÇÕES — os recortes da rua "Formações"

   Mesma estrutura das experiências (src/data/experiencias.js), mas sem imagem de capa:
   o PDF/PPTX não tem um slide para cada formação (só a linha do tempo do slide 2),
   então o jogo DESENHA o emblema do cartão a partir do campo `emblem`.
   Se um dia você tiver uma imagem de capa, basta colocá-la em src/assets/covers/
   e escrever o nome do arquivo em `cover`.

   Campos:
   - id:          único, sem espaços/acentos (vira #/saiba-mais/<id>)
   - group:       sempre 'formacoes'
   - title:       curso (título do cartão e da página "Saiba Mais")
   - institution: instituição (aparece na página "Saiba Mais")
   - emblem:      texto grande do emblema desenhado no cartão (a sigla da instituição)
   - date:        ano como aparece na linha do tempo; sort: AAAA-MM-DD só para ordenar
   - cover:       null = emblema desenhado pelo jogo; ou 'arquivo.webp' em src/assets/covers/
   - summary:     texto curto do cartão, da janela e da janela presa no chão
   - tags:        etiquetas da busca por tags (o 1º é a categoria e o último é o ano)
   - paragraphs:  texto completo (aceita [texto](https://endereço) para links)
   - links:       botões extras (pode ficar vazio)
   - related:     ids de experiências relacionadas (aparecem como atalhos em "Saiba Mais")
   ========================================================================== */

export const FORMATIONS = [
  {
    id: 'edu-faeterj-sistemas-de-informacao',
    group: 'formacoes',
    title: 'Tecnólogo em Sistemas de Informação',
    institution: 'FAETERJ-Rio',
    emblem: 'FAETERJ-Rio',
    date: '2010',
    sort: '2010-01-01',
    cover: null,
    summary: 'Tecnólogo em Sistemas de Informação pela FAETERJ-Rio, a base da minha formação em informática.',
    tags: ['Formações', 'Sistemas de Informação', 'Informática', 'FAETERJ', '2010'],
    paragraphs: [
      'Formação de tecnóloga em Sistemas de Informação pela FAETERJ-Rio, registrada em 2010 na minha trajetória.',
      'É a base da formação sólida na área de informática que sustenta minha atuação como instrutora de informática, desenvolvedora web e UX/UI Designer.',
    ],
    links: [],
    related: ['div-oficina-engenharia-de-prompt', 'div-rio-innovation-week'],
  },
  {
    id: 'edu-feuc-licenciatura-em-computacao',
    group: 'formacoes',
    title: 'Licenciatura em Computação',
    institution: 'FEUC',
    emblem: 'FEUC',
    date: '2012',
    sort: '2012-01-01',
    cover: null,
    summary: 'Licenciatura em Computação pela FEUC, onde também ministrei minicursos de Flash e animação.',
    tags: ['Formações', 'Computação', 'Licenciatura', 'Educação', 'FEUC', '2012'],
    paragraphs: [
      'Licenciatura em Computação pela FEUC, registrada em 2012 na minha trajetória.',
      'Foi na XI FEUCTEC 2011, evento da própria instituição, que ministrei os minicursos de Flash sobre banners interativos e pré-homes (veja as experiências relacionadas).',
    ],
    links: [],
    related: ['ux-banner-interativo-flash', 'ux-pre-home-flash'],
  },
  {
    id: 'edu-puc-minas-ia-e-aprendizagem-de-maquina',
    group: 'formacoes',
    title: 'Pós-graduação em Inteligência Artificial e Aprendizagem de Máquina',
    institution: 'PUC Minas',
    emblem: 'PUC Minas',
    date: '2022',
    sort: '2022-01-01',
    cover: null,
    short: 'Pós em IA e Aprendizagem de Máquina',
    summary: 'Especialização em Inteligência Artificial e Aprendizado de Máquina pela PUC Minas, concluída com um TCC de redes neurais.',
    tags: ['Formações', 'IA', 'Machine Learning', 'Dados', 'Pós-graduação', 'PUC Minas', '2022'],
    paragraphs: [
      'Pós-graduação em Inteligência Artificial e Aprendizagem de Máquina pela PUC Minas, registrada em 2022 na minha trajetória.',
      'O Trabalho de Conclusão de Curso propõe prever o volume útil do Reservatório de Funil (RJ) com uma Rede Neural Feed-Forward (veja a experiência relacionada).',
    ],
    links: [],
    related: ['dev-redes-neurais-ffnn'],
  },
]
