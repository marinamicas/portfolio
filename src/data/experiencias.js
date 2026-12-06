/* ==========================================================================
   EXPERIÊNCIAS — os 55 recortes das 3 ruas (UX/UI Design, Desenvolvimento, Diversos)

   Cada objeto abaixo vem de UM slide do PDF/PPTX "Minhas experiências". Este arquivo
   só tem dados (nenhuma lógica): o jogo desenha o cartão 3D, a janela, a janela presa
   no chão e a página "Saiba Mais" a partir do que está escrito aqui.

   Campos de cada experiência:
   - id:         único, sem espaços/acentos; vira o endereço da página (#/saiba-mais/<id>)
   - slide:      número do slide de origem (só para você se orientar)
   - group:      'desenvolvimento' | 'design' | 'diversos' → decide em qual rua o recorte fica
   - title:      título completo (página "Saiba Mais")
   - short:      (opcional) título curto do cartão 3D, para títulos muito longos
   - date:       data como aparece no slide (texto livre, ex.: '04 a 07/08/26')
   - sort:       AAAA-MM-DD, só para ordenar: o jogo mostra do mais recente ao mais antigo (ordem cronológica
                 decrescente) na rua, no inventário, no resumo e na busca. Em período (ex.: '04 a 07/08/26'), use a data final.
                 A ordem em que os registros estão escritos neste arquivo NÃO importa: quem decide é o `sort`.
   - cover:      imagem de capa, dentro de src/assets/covers/ (a imagem da esquerda do slide)
   - summary:    (opcional) texto curto do cartão/janela; sem ele, usa o início do 1º parágrafo
   - tags:       etiquetas usadas na busca por tags (o 1º é a categoria e o último é o ano)
   - paragraphs: texto completo; links no meio do texto ficam assim: [texto](https://endereço)
                 (para ligar a outra experiência use [texto](#/saiba-mais/<id>))
   - links:      botões do slide (a barra “⬥ Site oficial ⬥ LinkedIn” do topo da imagem original)

   Para adicionar, editar ou remover recortes, veja o passo a passo no README.md.
   ========================================================================== */

export const EXPERIENCES = [
  /* ══════════ DESENVOLVIMENTO · 16 recortes ══════════ */
  {
    id: 'dev-meu-site-e-acessivel',
    slide: 45, // número do slide no PDF/PPTX de origem
    group: 'desenvolvimento',
    title: 'Meu site é acessível?',
    date: '25/08/18',
    sort: '2018-08-25', // AAAA-MM-DD: só ordena os recortes na rua (do mais recente ao mais antigo)
    cover: 'dev-meu-site-e-acessivel.webp', // arquivo em src/assets/covers/
    tags: ['Desenvolvimento', 'Palestra', 'Docência', 'Evento', 'Acessibilidade', 'Front-end', 'WoMakersCode', 'Senac', '2018'],
    paragraphs: [
      'Palestrei no [Front-End Study Group #1](https://github.com/WoMakersCode/Front-end-Study-Group), promovido pela [WoMakersCode](https://www.womakerscode.org/) na Faculdade de Tecnologia Senac Rio (Centro – RJ), no qual, demonstrei com ferramentas práticas como avaliar e aprimorar a acessibilidade de sites. O encontro, organizado por Daiane Alves e Gabrielly Andrade, incluiu sessões de networking, palestras sobre carreira na tecnologia, minha apresentação “Meu site é acessível?”, React na prática, grupos de mentoria e revisão dos aprendizados.',
    ],
    links: [
      { label: 'Arquivo em PDF (apresentação)', url: './docs/experiencias/dev-meu-site-e-acessivel--arquivo-em-pdf-apresentacao.pdf' },
      { label: 'Arquivo em PowerPoint (apresentação)', url: 'https://docs.google.com/presentation/d/1R3DRKFAdZYcji6aKzl-4FgnXbLT-wZkW/edit?usp=sharing&ouid=103352006273573788131&rtpof=true&sd=true' },
    ],
  },
  {
    id: 'dev-redes-neurais-ffnn',
    slide: 39, // número do slide no PDF/PPTX de origem
    group: 'desenvolvimento',
    title: 'Rede Neural com predições de volume útil do reservatório de Funil (RJ) baseado em variáveis climáticas',
    short: 'Redes Neurais FFNN', // título curto (cartão 3D e lista); o título completo aparece em “Saiba Mais”
    date: '26/05/22',
    sort: '2022-05-26', // AAAA-MM-DD: só ordena os recortes na rua (do mais recente ao mais antigo)
    cover: 'dev-redes-neurais-ffnn.webp', // arquivo em src/assets/covers/
    summary: 'Trabalho de Conclusão de Curso da pós da PUC Minas Virtual para ser especialista em Inteligência Artificial e Aprendizagem de Máquina (2022).',
    tags: ['Desenvolvimento', 'IA', 'Dados', 'Sustentabilidade', 'PUC Minas', 'Front-end', 'Feed-forward Neural Network', 'Machine Learning', 'Python', 'TensorFlow', 'Keras', 'Scikit-learn', 'Pandas', 'NumPy', 'Jupyter Notebook', 'Colaboratory', 'HTML', 'CSS', 'GitHub Pages', 'VS Code', 'Inteligência artificial', 'Web design', '2022'],
    paragraphs: [
      'Trabalho de Conclusão de Curso para obter a especialização em IA e Aprendizado de Máquina da [PUC Minas](https://www.pucminas.br/pos/Paginas/pos-graduacao.aspx), o projeto propõe prever o volume útil do Reservatório de Funil (RJ) com uma Rede Neural Feed-Forward, a partir de variáveis climáticas. Utiliza dados meteorológicos e hidrológicos, aplicando técnicas de pré-processamento, análise exploratória, deep learning e avaliação estatística para apoiar o uso sustentável da água.',
    ],
    links: [
      { label: 'GitHub', url: 'https://github.com/MeusEstudos/RedesNeuraisFFNN/' },
      { label: 'GitHub Pages', url: 'https://meusestudos.github.io/RedesNeuraisFFNN/' },
      { label: 'LinkedIn', url: 'https://www.linkedin.com/posts/marinamicas_certificado-p%C3%B3s-gradua%C3%A7%C3%A3o-intelig%C3%AAncia-activity-7039044984578187264-5b7e?utm_source=share&utm_medium=member_desktop&rcm=ACoAAANe7zMBR9AnRyhtHwE4_O7GlKo_ZSAGzDE' },
    ],
  },
  {
    id: 'dev-site-michele-tavares',
    slide: 21, // número do slide no PDF/PPTX de origem
    group: 'desenvolvimento',
    title: 'Projeto voluntário 2: Site no GitHub Pages',
    date: '15/11/25',
    sort: '2025-11-15', // AAAA-MM-DD: só ordena os recortes na rua (do mais recente ao mais antigo)
    cover: 'dev-site-michele-tavares.webp', // arquivo em src/assets/covers/
    tags: ['Desenvolvimento', 'Voluntário', 'Front-end', 'HTML/CSS', 'GitHub Pages', 'Web design', 'IA', 'Saúde', '2025'],
    paragraphs: [
      'Site desenvolvido por mim com auxílio de chats de IA, contendo HTML e CSS, no GitHub Pages para Fisioterapeuta e Professora de Pilates Michele Tavares, com vasta experiência em reabilitação e exercícios terapêuticos em Paracambi/RJ, oferecendo atendimento personalizado e de qualidade.',
      'OBS: Para os projetos voluntários de sites eu criei um padrão de design, mudando apenas o conteúdo e a cor. Personalizar de forma exclusiva será cobrado ;)',
    ],
    links: [
      { label: 'GitHub', url: 'https://github.com/pilates-fisioterapia/micheletavares' },
      { label: 'GitHub Pages', url: 'https://pilates-fisioterapia.github.io/micheletavares/' },
    ],
  },
  {
    id: 'dev-site-dra-rosana-pontremolez',
    slide: 20, // número do slide no PDF/PPTX de origem
    group: 'desenvolvimento',
    title: 'Projeto voluntário 1: Site no GitHub Pages',
    date: '08/02/26',
    sort: '2026-02-08', // AAAA-MM-DD: só ordena os recortes na rua (do mais recente ao mais antigo)
    cover: 'dev-site-dra-rosana-pontremolez.webp', // arquivo em src/assets/covers/
    tags: ['Desenvolvimento', 'Voluntário', 'Front-end', 'HTML/CSS', 'GitHub Pages', 'Web design', 'IA', 'Saúde', '2026'],
    paragraphs: [
      'Site desenvolvido por mim com auxílio de chats de IA, contendo HTML e CSS, no GitHub Pages para Drª Rosana Pontremolez. Médica ginecologista e dermatologista em Paracambi/RJ, oferece um cuidado integral à mulher, unindo saúde hormonal e reprodutiva aos cuidados da pele, cabelos e unhas.',
      'OBS: Para os projetos voluntários de sites eu criei um padrão de design, mudando apenas o conteúdo e a cor. Personalizar de forma exclusiva será cobrado ;)',
    ],
    links: [
      { label: 'GitHub', url: 'https://github.com/dermatologia/rosanapontremolez' },
      { label: 'GitHub Pages', url: 'https://dermatologia.github.io/rosanapontremolez/' },
    ],
  },
  {
    id: 'dev-portfolio-gamificado',
    slide: 7, // número do slide no PDF/PPTX de origem
    group: 'desenvolvimento',
    title: 'Meu portfólio gamificado',
    date: '20/10/26',
    sort: '2026-10-20', // AAAA-MM-DD: só ordena os recortes na rua (do mais recente ao mais antigo)
    cover: 'dev-portfolio-gamificado.webp', // arquivo em src/assets/covers/
    tags: ['Desenvolvimento', 'Games', 'Three.js', 'Vite', 'GSAP', 'cannon-es', 'Claude', 'IA generativa', 'Hackathon', 'Música', 'Front-end', 'GitHub Pages', '2026'],
    paragraphs: [
      'Criei este portfólio 3D jogável em Three.js + cannon-es (física) + GSAP (câmera e tempo) com Vite e publicado no GitHub Pages.',
      'Utilizei os 70 dólares de créditos do Claude que ganhei no hackathon do Impact Lab Rio. Totalizando 3 dias com o Claude e agora editando o conteúdo mais à mão, intercalando a produtividade com outras IAs em pequenos recortes. No jogo, o visitante pedala uma bicicleta por um mundo de formas triangulares de colagem digital embalado pela trilha sonora criada pelo meu filho Daniel Micas Jardim da Silva. Os recortes atropelados desvendam minha trajetória profissional.',
    ],
    links: [
      { label: 'Site oficial', url: 'https://marinamicas.github.io/portfolio/' },
      { label: 'LinkedIn', url: 'https://lnkd.in/p/daekdTde' },
    ],
  },
  {
    id: 'dev-holograma-naves-do-conhecimento',
    slide: 5, // número do slide no PDF/PPTX de origem
    group: 'desenvolvimento',
    title: 'Holograma Naves do Conhecimento',
    date: '19/12/26',
    sort: '2026-12-19', // AAAA-MM-DD: só ordena os recortes na rua (do mais recente ao mais antigo)
    cover: 'dev-holograma-naves-do-conhecimento.webp', // arquivo em src/assets/covers/
    tags: ['Desenvolvimento', 'Holograma', 'Comandos de voz', 'Naves do Conhecimento', 'EBAT', 'Arte', 'Código aberto', 'Claude', 'IA', 'Three.js', 'Vosk', 'Silero VAD', 'ONNX Runtime Web', 'Google Earth', 'Vídeo', 'Música', '2026'],
    paragraphs: [
      'Projeto que desenvolvi em parceria com [Iara Bartalini](https://www.linkedin.com/in/iaiakedemy), com apoio da [IA Claude](https://claude.ai/new), como trabalho final da [Escola Brasileira de Arte e Tecnologia (EBAT), polo Rio de Janeiro](https://ebat.com.br/rio/).',
      'Iara iniciou a programação e escolheu a trilha sonora, enquanto eu idealizei o projeto, criei os vídeos no Google Earth e dei continuidade ao código. A aplicação utiliza tecnologias de código aberto, como [Vosk](https://github.com/ccoreilly/vosk-browser) (modelo [vosk-model-small-pt-0.3](https://alphacephei.com/vosk/models)), [Silero VAD](https://github.com/snakers4/silero-vad), [ONNX Runtime Web](https://onnxruntime.ai/docs/get-started/with-javascript/web.html) e [Three.js](https://github.com/mrdoob/three.js).',
    ],
    links: [
      { label: 'Site oficial', url: 'https://projetos-ebat.github.io/holograma-naves/' },
      { label: 'LinkedIn', url: 'https://lnkd.in/p/dT_tkn9E' },
      { label: 'Pitch (PDF)', url: './docs/experiencias/dev-holograma-naves-do-conhecimento--pitch-pdf.pdf' },
    ],
    related: ['dev-entrelacamento-quantico'],
  },
  {
    id: 'dev-entrelacamento-quantico',
    slide: 13, // número do slide no PDF/PPTX de origem
    group: 'desenvolvimento',
    title: 'O Entrelaçamento Quântico',
    date: '04/12/26',
    sort: '2026-12-04', // AAAA-MM-DD: só ordena os recortes na rua (do mais recente ao mais antigo)
    cover: 'dev-entrelacamento-quantico.webp', // arquivo em src/assets/covers/
    tags: ['Desenvolvimento', 'Arte', 'Inovação', 'EBAT', 'IA', 'Inteligência artificial', 'Computação criativa', 'Vibe coding', 'Animação', 'Gamificação', 'Experiências interativas', '2026'],
    paragraphs: [
      'O Entrelaçamento Quântico é meu projeto autoral que reúne os trabalhos desenvolvidos durante minha formação em Arte e Tecnologia na [EBAT](https://ebat.com.br/rio/), explorando a integração entre arte, inovação e tecnologia por meio de experimentações com Inteligência Artificial, Computação Criativa, Vibe Coding, programação, animação, gamificação e experiências interativas.',
      'Uma jornada de aprendizado, criatividade e transformação de ideias em projetos autorais.',
    ],
    links: [
      { label: 'Site oficial', url: 'https://projetos-ebat.github.io/O-Entrelacamento-Quantico/' },
      { label: 'LinkedIn', url: 'https://lnkd.in/p/d-vvNYgC' },
    ],
    related: ['dev-holograma-naves-do-conhecimento'],
  },
  {
    id: 'dev-literadados',
    slide: 6, // número do slide no PDF/PPTX de origem
    group: 'desenvolvimento',
    title: 'Literadados',
    date: '05/12/26',
    sort: '2026-12-05', // AAAA-MM-DD: só ordena os recortes na rua (do mais recente ao mais antigo)
    cover: 'dev-literadados.webp', // arquivo em src/assets/covers/
    tags: ['Desenvolvimento', 'PWA', 'Mobile-first', 'Off-line', 'Livro interativo', 'Games', 'Educação', 'Dados', 'HTML', 'CSS', 'JavaScript', 'Claude', 'IA', 'GitHub Pages', '2026'],
    paragraphs: [
      'Criei um PWA mobile-first e offline que reúne três livros interativos com efeito realista de virada de página e minijogos inspirados em clássicos da literatura para ensinar Engenharia, Ciência e Análise de Dados.',
      'Desenvolvi a interface e as mecânicas interativas com HTML5, CSS3, JavaScript e arquitetura PWA em alta produtividade com a [IA Claude](https://claude.ai/new).',
    ],
    links: [
      { label: 'Site oficial', url: 'https://meusestudos.github.io/Literadados/' },
      { label: 'GitHub', url: 'https://github.com/MeusEstudos/Literadados' },
      { label: 'LinkedIn', url: 'https://lnkd.in/p/d9eZXCPn' },
    ],
  },
  {
    id: 'dev-rpg-protocolo-producao',
    slide: 7, // número do slide no PDF/PPTX de origem
    group: 'desenvolvimento',
    title: 'Jogo de RPG: Protocolo Produção',
    short: 'RPG: Protocolo Produção', // título curto (cartão 3D e lista); o título completo aparece em “Saiba Mais”
    date: '05/12/26',
    sort: '2026-12-05', // AAAA-MM-DD: só ordena os recortes na rua (do mais recente ao mais antigo)
    cover: 'dev-rpg-protocolo-producao.webp', // arquivo em src/assets/covers/
    tags: ['Desenvolvimento', 'Games', 'RPG', 'Game educativo', 'Programação', 'HTML', 'CSS', 'JavaScript', 'IA generativa', 'Claude', 'GitHub Pages', '2026'],
    paragraphs: [
      'Criei um baralho educacional de RPG com estética cyberpunk e mangá que transforma linguagens de programação, frameworks, ferramentas e eventos de engenharia de software em cartas jogáveis.',
      'Estruturei o projeto utilizando HTML, CSS, JavaScript e fluxos de IA generativa, desenvolvendo os ativos e a lógica em alta produtividade com a [IA Claude](https://claude.ai/new).',
    ],
    links: [
      { label: 'Site oficial', url: 'https://meusestudos.github.io/RPG-LP-Cartas/' },
      { label: 'GitHub', url: 'https://github.com/MeusEstudos/RPG-LP-Cartas' },
      { label: 'LinkedIn', url: 'https://lnkd.in/p/da4VkGSJ' },
    ],
  },
  {
    id: 'dev-modo-ave',
    slide: 8, // número do slide no PDF/PPTX de origem
    group: 'desenvolvimento',
    title: 'Modo Ave',
    date: '04 e 05/12/26',
    sort: '2026-12-05', // AAAA-MM-DD: só ordena os recortes na rua (do mais recente ao mais antigo)
    cover: 'dev-modo-ave.webp', // arquivo em src/assets/covers/
    tags: ['Desenvolvimento', 'PWA', 'Mobile-first', 'Off-line', 'Quiz', 'Aves', 'IA generativa', 'WebGPU', 'ONNX Runtime Web', 'SD-Turbo', 'Claude', 'GitHub Pages', '2026'],
    paragraphs: [
      'Desenvolvi este PWA mobile-first e offline-first que conecta usuários a espécies da avifauna por meio de um quiz de personalidade e geração local de retratos combinados.',
      'Apliquei WebGPU, ONNX Runtime Web, SD-Turbo e tecnologias web modernas, construindo toda a arquitetura em alta produtividade com a [IA Claude](https://claude.ai/new).',
    ],
    links: [
      { label: 'Site oficial', url: 'https://meusestudos.github.io/ModoAve/' },
      { label: 'GitHub', url: 'https://github.com/MeusEstudos/ModoAve' },
      { label: 'LinkedIn', url: 'https://lnkd.in/p/d_U6f4Un' },
    ],
  },
  {
    id: 'dev-canivete-brasileiro',
    slide: 9, // número do slide no PDF/PPTX de origem
    group: 'desenvolvimento',
    title: 'Canivete Brasileiro',
    date: '04 e 05/12/26',
    sort: '2026-12-05', // AAAA-MM-DD: só ordena os recortes na rua (do mais recente ao mais antigo)
    cover: 'dev-canivete-brasileiro.webp', // arquivo em src/assets/covers/
    tags: ['Desenvolvimento', 'PWA', 'Mobile-first', 'Off-line', 'Resolução de problemas', 'Metodologias', 'HTML', 'CSS', 'JavaScript', 'Claude', 'GitHub Pages', '2026'],
    paragraphs: [
      'Desenvolvi um PWA mobile-first e offline-first pensado como um canivete suíço digital para buscar, favoritar, registrar casos práticos e compartilhar ferramentas e metodologias de resolução de problemas por tags.',
      'Construí a aplicação com HTML, CSS, JavaScript e armazenamento local PWA em alta produtividade com a [IA Claude](https://claude.ai/new).',
    ],
    links: [
      { label: 'Site oficial', url: 'https://meusestudos.github.io/CaniveteBrasileiro/' },
      { label: 'GitHub', url: 'https://github.com/MeusEstudos/CaniveteBrasileiro' },
      { label: 'LinkedIn', url: 'https://lnkd.in/p/dM4-aKQ2' },
    ],
  },
  {
    id: 'dev-rpg-linguagem-de-programas',
    slide: 10, // número do slide no PDF/PPTX de origem
    group: 'desenvolvimento',
    title: 'Jogo de RPG: mundo exploratório da Linguagem de Programas',
    short: 'RPG: Linguagem de Programas', // título curto (cartão 3D e lista); o título completo aparece em “Saiba Mais”
    date: '04 e 05/12/26',
    sort: '2026-12-05', // AAAA-MM-DD: só ordena os recortes na rua (do mais recente ao mais antigo)
    cover: 'dev-rpg-linguagem-de-programas.webp', // arquivo em src/assets/covers/
    tags: ['Desenvolvimento', 'PWA', 'Off-line', 'Games', 'RPG', 'Game educativo', 'Programação', 'Educação', 'Three.js', 'cannon-es', 'GSAP', 'Vite', 'GitHub Pages', 'Claude', '2026'],
    paragraphs: [
      'Desenvolvi um PWA 3D educacional e offline de RPG voltado ao ensino de linguagens de programação, com Mestre interativo, roteiros personalizáveis, três mundos low-poly e emissão de certificado em PDF.',
      'Apliquei Three.js, cannon-es, GSAP, Vite e GitHub Pages, alcançando alta produtividade no desenvolvimento com a [IA Claude](https://claude.ai/new).',
    ],
    links: [
      { label: 'Site oficial', url: 'https://meusestudos.github.io/RPG-LP-Mundos/' },
      { label: 'GitHub', url: 'https://github.com/MeusEstudos/RPG-LP-Mundos' },
      { label: 'LinkedIn', url: 'https://lnkd.in/p/d_i89Sdy' },
    ],
  },
  {
    id: 'dev-diario-de-saude',
    slide: 11, // número do slide no PDF/PPTX de origem
    group: 'desenvolvimento',
    title: 'Diário de Saúde',
    date: '02 a 05/12/26',
    sort: '2026-12-05', // AAAA-MM-DD: só ordena os recortes na rua (do mais recente ao mais antigo)
    cover: 'dev-diario-de-saude.webp', // arquivo em src/assets/covers/
    tags: ['Desenvolvimento', 'Saúde', 'PWA', 'Responsivo', 'HTML', 'CSS', 'JavaScript', 'Claude', 'GitHub Pages', '2026'],
    paragraphs: [
      'Criei uma aplicação web focada no acompanhamento e registro prático de informações de saúde com navegação simples e responsiva.',
      'Estruturei o projeto com HTML, CSS, JavaScript e arquitetura PWA, desenvolvendo as funcionalidades em alta produtividade com a [IA Claude](https://claude.ai/new).',
    ],
    links: [
      { label: 'Site oficial', url: 'https://meusestudos.github.io/DiarioSaude/' },
      { label: 'GitHub', url: 'https://github.com/MeusEstudos/DiarioSaude' },
      { label: 'LinkedIn', url: 'https://lnkd.in/p/d3hfubn7' },
    ],
  },
  {
    id: 'dev-arte-e-tecnologia',
    slide: 12, // número do slide no PDF/PPTX de origem
    group: 'desenvolvimento',
    title: 'Arte & Tecnologia',
    date: '02 a 05/12/26',
    sort: '2026-12-05', // AAAA-MM-DD: só ordena os recortes na rua (do mais recente ao mais antigo)
    cover: 'dev-arte-e-tecnologia.webp', // arquivo em src/assets/covers/
    tags: ['Desenvolvimento', 'Arte', 'EBAT', 'Web design', 'Front-end', 'Responsivo', 'HTML', 'CSS', 'JavaScript', 'GitHub Pages', 'Claude', '2026'],
    paragraphs: [
      'Desenvolvi este portal web para apresentar os serviços que ofereço, inspirado nos conhecimentos adquiridos na minha formação em Arte e Tecnologia pela [Escola Brasileira de Arte e Tecnologia (EBAT), polo Rio de Janeiro](https://ebat.com.br/rio/).',
      'Construí a interface responsiva com HTML, CSS, JavaScript e hospedagem no GitHub Pages, acelerando a prototipação e o refinamento em alta produtividade com a [IA Claude](https://claude.ai/new).',
    ],
    links: [
      { label: 'Site oficial', url: 'https://arte-tecnologia.github.io/_/' },
      { label: 'GitHub', url: 'https://github.com/arte-tecnologia/_' },
      { label: 'LinkedIn', url: 'https://lnkd.in/p/dx3BamaN' },
    ],
  },
  {
    id: 'dev-agente-inteligente-chatbot-pdf',
    slide: 28, // número do slide no PDF/PPTX de origem
    group: 'desenvolvimento',
    title: 'Agente Inteligente através de ChatBot de documentos PDF',
    short: 'Agente Inteligente: ChatBot de PDF', // título curto (cartão 3D e lista); o título completo aparece em “Saiba Mais”
    date: '26/01/26',
    sort: '2026-01-26', // AAAA-MM-DD: só ordena os recortes na rua (do mais recente ao mais antigo)
    cover: 'dev-agente-inteligente-chatbot-pdf.webp', // arquivo em src/assets/covers/
    tags: ['Desenvolvimento', 'Agentes de IA', 'IA', 'Chatbot', 'Python', 'Streamlit', 'Groq', 'PyPDF', 'Gemini', '2026'],
    paragraphs: [
      'Desenvolvi, com o auxílio do Gemini, este Chatbot de documentos PDF utilizando Python, Streamlit, Groq e PyPDF. Publicado no Streamlit Community Cloud, o app permite enviar arquivos PDF e fazer perguntas sobre o conteúdo direto pelo navegador, sem necessidade de instalação local.',
      'Nota: o agente está temporariamente fora do ar porque o modelo original da Groq foi desativado; para reativá-lo, basta atualizar o nome do modelo no GitHub e reiniciar o Streamlit.',
    ],
    links: [
      { label: 'Site oficial (ativo | respostas da IA pausadas)', url: 'https://agenteinteligente.streamlit.app/' },
      { label: 'GitHub', url: 'https://github.com/MeusEstudos/AgenteInteligente' },
      { label: 'LinkedIn', url: 'https://lnkd.in/p/dPDS5tZ5' },
    ],
  },
  {
    id: 'dev-agentes-de-ia-ms-learn',
    slide: 6, // número do slide no PDF/PPTX de origem
    group: 'desenvolvimento',
    title: 'Agentes de IA • MS Learn',
    date: '06/12/26',
    sort: '2026-12-06', // AAAA-MM-DD: só ordena os recortes na rua (do mais recente ao mais antigo)
    cover: 'dev-agentes-de-ia-ms-learn.webp', // arquivo em src/assets/covers/
    tags: ['Desenvolvimento', 'Agentes de IA', 'IA', 'Educação', 'PWA', 'Off-line', 'Chatbot', 'JavaScript', 'Gemini', 'Groq', 'Claude', 'Microsoft Learn', 'UniCarioca', 'GitHub Pages', '2026'],
    paragraphs: [
      'Criei, com o [IA Claude](https://claude.ai/new), esse tutor para auxiliar os grupos do [Programa Agent.IA da Unicarioca](https://www.instagram.com/p/DcmHpGhFruo/?utm_source=ig_web_button_share_sheet) com o ecossistema da Microsoft. É um PWA (Progressive Web App) que organiza, em 9 fases cronológicas, os 57 recursos oficiais do Microsoft Learn para criar agentes de IA: do planejamento e custos até interfaces, hospedagem, segurança e observabilidade em produção.',
      'Desenvolvida em JavaScript puro, que oferece chat integrado com IA (Gemini/Groq), simulador de estudos e anotações com uso offline.',
    ],
    links: [
      { label: 'Site oficial', url: 'https://agentes-de-ia-unicarioca.github.io/MentorIA/' },
      { label: 'GitHub', url: 'https://github.com/MeusEstudos/Literadados' },
      { label: 'LinkedIn', url: 'https://lnkd.in/p/djEZjfn8' },
    ],
  },
  /* ══════════ UX/UI DESIGN · 17 recortes ══════════ */
  {
    id: 'ux-pre-home-flash',
    slide: 47, // número do slide no PDF/PPTX de origem
    group: 'design',
    title: 'Animações com Flash para a criação de pré-home',
    short: 'Animações com Flash: pré-home', // título curto (cartão 3D e lista); o título completo aparece em “Saiba Mais”
    date: '27/10/11',
    sort: '2011-10-27', // AAAA-MM-DD: só ordena os recortes na rua (do mais recente ao mais antigo)
    cover: 'ux-pre-home-flash.webp', // arquivo em src/assets/covers/
    tags: ['UX/UI Design', 'Minicurso', 'Docência', 'Flash', 'Animação', 'Front-end', 'FEUC', '2011'],
    paragraphs: [
      'Na XI FEUCTEC 2011, evento da instituição de ensino [FEUC](https://www.feuc.br/), ministrei um minicurso sobre criação de pré-homes no Flash com foco em UX/UI. Contendo planejamento da estrutura visual (configurando documentos em 900x500 px a 6 fps) até a publicação em HTML/SWF.',
      'Nas técnicas de animação em multicamadas foram aplicadas para criar transições fluidas e microinterações que tornavam a experiência mais envolvente e intuitiva, sempre com um pensamento centrado no usuário.',
    ],
    links: [
      { label: 'Arquivo em PDF (apresentação)', url: './docs/experiencias/ux-pre-home-flash--arquivo-em-pdf-apresentacao.pdf' },
    ],
  },
  {
    id: 'ux-banner-interativo-flash',
    slide: 46, // número do slide no PDF/PPTX de origem
    group: 'design',
    title: 'Criação de Banner Interativo com Flash',
    date: '27/10/11',
    sort: '2011-10-27', // AAAA-MM-DD: só ordena os recortes na rua (do mais recente ao mais antigo)
    cover: 'ux-banner-interativo-flash.webp', // arquivo em src/assets/covers/
    tags: ['UX/UI Design', 'Minicurso', 'Docência', 'Flash', 'Animação', 'Microinterações', 'FEUC', '2011'],
    paragraphs: [
      'Na XI FEUCTEC 2011, evento da instituição de ensino [FEUC](https://www.feuc.br/), ministrei um minicurso de Flash com foco na criação de banners interativos que uniam técnica e design centrado no usuário.',
      'Os participantes aprenderam animações no Flash usando keyframes e ActionScript para criar microinterações engajadoras, sempre considerando a jornada do usuário e a usabilidade durante a interação.',
    ],
    links: [
      { label: 'Arquivo em PDF (apresentação)', url: './docs/experiencias/ux-banner-interativo-flash--arquivo-em-pdf-apresentacao.pdf' },
    ],
  },
  {
    id: 'ux-a-criacao-dos-jogos',
    slide: 42, // número do slide no PDF/PPTX de origem
    group: 'design',
    title: 'A criação dos Jogos',
    date: '23/08/19',
    sort: '2019-08-23', // AAAA-MM-DD: só ordena os recortes na rua (do mais recente ao mais antigo)
    cover: 'ux-a-criacao-dos-jogos.webp', // arquivo em src/assets/covers/
    tags: ['UX/UI Design', 'Evento', 'Games', 'Arte', 'SBGames', 'Reconhecimento', '2019'],
    paragraphs: [
      'A arte foi inspirada na pintura "A Criação de Adão", de Michelangelo, unindo dois personagens de jogos: Lara Croft e Pitfall, além de uma representação matemática (um modelo tridimensional que representa Deus).',
      'Ela foi criada por mim para a amostra de artes do [SBGames 2019](https://www.sbgames.org/sbgames2019/mostra-de-artes/), realizado na Barra da Tijuca. A arte não foi premiada, mas foi selecionada para o evento, o que já representou, por si só, uma vitória para mim!',
    ],
    links: [
      { label: 'SBGames 2019', url: 'https://www.sbgames.org/sbgames2019/mostra-de-artes/' },
      { label: 'Arquivo em PDF (apresentação)', url: './docs/experiencias/ux-a-criacao-dos-jogos--arquivo-em-pdf-apresentacao.pdf' },
    ],
  },
  {
    id: 'ux-desenhos-digitais-e-manuais',
    slide: 41, // número do slide no PDF/PPTX de origem
    group: 'design',
    title: 'Desenhos digitais e manuais',
    date: '2022',
    sort: '2022-01-01', // AAAA-MM-DD: só ordena os recortes na rua (do mais recente ao mais antigo)
    cover: 'ux-desenhos-digitais-e-manuais.webp', // arquivo em src/assets/covers/
    tags: ['UX/UI Design', 'Ilustração', 'Branding', 'Figma', 'Inkscape', 'CorelDraw', 'Photoshop', 'Illustrator', 'Flash', 'Desenho a mão', '2022'],
    paragraphs: [
      'Desenvolvi design de marca, ilustrações digitais e manuais, identidade visual e interfaces web para projetos educacionais, comerciais e culturais.',
      'Foi utilizado o Figma, Inkscape, CorelDraw, Photoshop, Illustrator, Flash, além de lápis físico e lápis de cor. No link para o arquivo em PDF, encontram-se diversos desenhos que vão além dos exibidos na imagem ao lado.',
    ],
    links: [
      { label: 'Arquivo em PDF (de todos os desenhos que fiz em visualização pequena)', url: './docs/experiencias/ux-desenhos-digitais-e-manuais--arquivo-em-pdf-de-todos-os-desenhos-que-fiz-em-visualizacao-pequena.pdf' },
    ],
  },
  {
    id: 'ux-ponto-nasajon',
    slide: 40, // número do slide no PDF/PPTX de origem
    group: 'design',
    title: 'UX do sistema Ponto na Nasajon',
    date: '12/05/22',
    sort: '2022-05-12', // AAAA-MM-DD: só ordena os recortes na rua (do mais recente ao mais antigo)
    cover: 'ux-ponto-nasajon.webp', // arquivo em src/assets/covers/
    tags: ['UX/UI Design', 'UX Research', 'Usabilidade', 'Nasajon', '2022'],
    paragraphs: [
      'Participei do planejamento dos testes de usabilidade do sistema “Meu Ponto” com uma equipe de designers, focando em fluxos como ajustes de marcações e buscas de relatórios.',
      'Apesar das dificuldades no recrutamento de participantes, devido à baixa maturidade de UX da empresa, a squad de UX também incluiu a imersão em estratégias teóricas de UX em reuniões remotas, promovendo o aprendizado coletivo.',
    ],
    links: [],
  },
  {
    id: 'ux-nomenclatura-css',
    slide: 38, // número do slide no PDF/PPTX de origem
    group: 'design',
    title: 'UX da nomenclatura de classes CSS (Cascading Style Sheet)',
    short: 'UX da nomenclatura de classes CSS', // título curto (cartão 3D e lista); o título completo aparece em “Saiba Mais”
    date: '12/07/22',
    sort: '2022-07-12', // AAAA-MM-DD: só ordena os recortes na rua (do mais recente ao mais antigo)
    cover: 'ux-nomenclatura-css.webp', // arquivo em src/assets/covers/
    tags: ['UX/UI Design', 'Front-end', 'HTML/CSS', 'Usabilidade', 'Padronização', '2022'],
    paragraphs: [
      'O estudo foi realizado pela constatação de que a falta de padronização gerava inconsistências visuais e dificultava o onboarding de novos desenvolvedores, comprovando a necessidade de uma arquitetura mais intuitiva. Em equipe com um dev Front-End, testamos duas arquiteturas CSS.',
      'Eu como UX/UI Designer, analisei os impactos na usabilidade e manutenção, enquanto ele focou na implementação.',
    ],
    links: [
      { label: 'Arquivo em PDF (cartilha da nomenclatura adotada)', url: './docs/experiencias/ux-nomenclatura-css--arquivo-em-pdf-cartilha-da-nomenclatura-adotada.pdf' },
    ],
  },
  {
    id: 'ux-colaboradora-top-nasajon',
    slide: 36, // número do slide no PDF/PPTX de origem
    group: 'design',
    title: 'Título de colaboradora top na Nasajon',
    date: '2023',
    // Só o ano está escrito (sem mês/dia), então a posição segue a ordem dos slides do PDF: este (slide 36) vem logo
    // ANTES do recorte de 28/02/23 (slide 37). Por isso o `sort` repete 2023-02-28 e o desempate é pelo número do slide.
    sort: '2023-02-28', // AAAA-MM-DD: só ordena os recortes na rua (do mais recente ao mais antigo)
    cover: 'ux-colaboradora-top-nasajon.webp', // arquivo em src/assets/covers/
    tags: ['UX/UI Design', 'Reconhecimento', 'Carreira', 'Nasajon', '2023'],
    paragraphs: [
      'Fui reconhecida pela [Nasajon](https://nasajon.com.br/) com o título de “Colaboradora TOP 2023” em razão da minha excelente performance técnica e comportamental ao longo de 2022 exercendo o cargo de UX/UI Designer.',
    ],
    links: [
      { label: 'LinkedIn', url: 'https://www.linkedin.com/posts/marinamicas_uxdesign-activity-7010627285359734784-f0dx?utm_source=share&utm_medium=member_desktop&rcm=ACoAAANe7zMBR9AnRyhtHwE4_O7GlKo_ZSAGzDE' },
    ],
  },
  {
    id: 'ux-meu-rh-nasajon',
    slide: 37, // número do slide no PDF/PPTX de origem
    group: 'design',
    title: 'UX do sistema Meu RH na Nasajon',
    date: '28/02/23',
    sort: '2023-02-28', // AAAA-MM-DD: só ordena os recortes na rua (do mais recente ao mais antigo)
    cover: 'ux-meu-rh-nasajon.webp', // arquivo em src/assets/covers/
    tags: ['UX/UI Design', 'UX Research', 'Nasajon', 'Mapa de empatia', 'Jornada do usuário', 'RH', '2023'],
    paragraphs: [
      'Em pesquisa com 8 profissionais de RH (2 analistas e 6 gestores), identificamos que o sistema existente não evitava excesso de tarefas manuais.',
      'Com análise temática, mapa de empatia e jornada do usuário, encontramos oportunidades de otimização. O foco em UX estratégico (automatização de fluxos), validado pelo método PURE, mostrou potencial para reduzir operações manuais.',
    ],
    links: [],
  },
  {
    id: 'ux-triplo-brilho',
    slide: 35, // número do slide no PDF/PPTX de origem
    group: 'design',
    title: 'Triplo Brilho',
    date: '18/12/23',
    sort: '2023-12-18', // AAAA-MM-DD: só ordena os recortes na rua (do mais recente ao mais antigo)
    cover: 'ux-triplo-brilho.webp', // arquivo em src/assets/covers/
    summary: 'Fiz um projeto chamado Triplo Brilho, que explora o terceiro diamante do tão conhecido duplo diamante em nossos processos de design (2023).',
    tags: ['UX/UI Design', 'UX Research', 'Front-end', 'Figma', 'HTML/CSS', 'Duplo Diamante', 'Prototipação', 'Triplo diamante', 'Figma for VS Code', 'HTML', 'CSS', 'JavaScript', 'GitHub Pages', 'Web design', '2023'],
    paragraphs: [
      'Desenvolvi o [projeto "Triplo Brilho"](https://meusestudos.github.io/TriploBrilho/) como uma evolução do Duplo Diamante, adicionando uma terceira etapa focada na implementação prática, com HTML e CSS.',
      'Essa abordagem, detalhada no meu estudo, integra princípios de UX estratégico (validação contínua) e UI executável (prototipagem funcional), garantindo que as soluções de design sejam tecnicamente viáveis e centradas no usuário final.',
    ],
    links: [
      { label: 'Figma (mobile)', url: 'https://www.figma.com/proto/du84xTzYaVAR8EgIZxkLRH/Triplo-brilho?type=design&node-id=5-10&t=DavclcsSKinqPtRk-1&scaling=contain&page-id=0%3A1&starting-point-node-id=5%3A10&mode=design' },
      { label: 'GitHub', url: 'https://github.com/MeusEstudos/TriploBrilho' },
      { label: 'GitHub Pages', url: 'https://meusestudos.github.io/TriploBrilho/' },
      { label: 'LinkedIn', url: 'https://www.linkedin.com/posts/marinamicas_triplo-brilho-activity-7142384444857917441-st8F?utm_source=share&utm_medium=member_desktop&rcm=ACoAAANe7zMBR9AnRyhtHwE4_O7GlKo_ZSAGzDE' },
      { label: 'Medium', url: 'https://medium.com/@marinamicas/triplo-brilho-ab576d5d02ff' },
    ],
  },
  {
    id: 'ux-bootcampinho-entre-aspas',
    slide: 34, // número do slide no PDF/PPTX de origem
    group: 'design',
    title: 'Bootcampinho de UI/UX Design',
    date: '19/12/23',
    sort: '2023-12-19', // AAAA-MM-DD: só ordena os recortes na rua (do mais recente ao mais antigo)
    cover: 'ux-bootcampinho-entre-aspas.webp', // arquivo em src/assets/covers/
    tags: ['UX/UI Design', 'Curso', 'UX Research', 'Processos de design', 'Entrevistas', '2023'],
    paragraphs: [
      'Durante o [Bootcampinho UI/UX Design (She is Creative)](https://sheisacreative.com.br/curso/bootcampinho-ui-ux-design-2), desenvolvi o [projeto "Entre Aspas"](https://www.youtube.com/watch?v=SpSB48AO_2Y&t=1s), criando um recurso visual que simplifica processos de design para não-designers em um formato filosófico.',
      'Apliquei diversos fundamentos de UX e UI, com destaque para o UX Research (realizado por meio de entrevistas com o público-alvo), que traduziu reflexões complexas em uma experiência intuitiva e inspiradora – alinhada aos métodos ensinados no curso.',
    ],
    links: [
      { label: 'LinkedIn', url: 'https://www.linkedin.com/posts/marinamicas_entre-aspas-activity-7143040488797904896-dLdJ?utm_source=share&utm_medium=member_desktop&rcm=ACoAAANe7zMBR9AnRyhtHwE4_O7GlKo_ZSAGzDE' },
      { label: 'Medium', url: 'https://medium.com/@marinamicas/os-processos-de-design-entre-aspas-b439c806b11b' },
      { label: 'Notion', url: 'https://marinamicas.notion.site/Entre-aspas-130f4acce00b41a0a7aa2d5334ff01fc' },
      { label: 'Youtube', url: 'https://www.youtube.com/watch?v=SpSB48AO_2Y&t=1s' },
    ],
  },
  {
    id: 'ux-equipe-ux-ui-design',
    slide: 33, // número do slide no PDF/PPTX de origem
    group: 'design',
    title: 'Como estruturar uma equipe de UX/UI design?',
    date: '16/01/24',
    sort: '2024-01-16', // AAAA-MM-DD: só ordena os recortes na rua (do mais recente ao mais antigo)
    cover: 'ux-equipe-ux-ui-design.webp', // arquivo em src/assets/covers/
    summary: 'Realizei uma pesquisa com 4 categorias de resumos teóricos para ter um fundamento na estruturação de uma equipe de UX/UI design (2024).',
    tags: ['UX/UI Design', 'UX Research', 'Gestão', 'Estrutura de equipe', 'Experiência da Marca (BX)', 'Experiência do Cliente (CX)', 'Maturidade UX', 'Profissões de UX/UI design', '2024'],
    paragraphs: [
      'Elaborei um guia estratégico para estruturar equipes de UX/UI Design, adaptando a composição de cargos (Júnior, Pleno, Sênior) aos níveis de maturidade digital das empresas (iniciante, intermediário, avançado) e a seus objetivos de negócio.',
      'O framework proposto equilibra pesquisa técnica especializada com alinhamento organizacional, garantindo escalabilidade e eficiência nos processos de design.',
    ],
    links: [
      { label: 'Planilha automatizada para identificação de equipe UX/UI', url: 'https://docs.google.com/spreadsheets/d/1qwJEJ1FGSP7hV7C4xV0q-rEyzF54EYU5GysSGSfmdEg/edit?usp=sharing' },
      { label: 'Vídeo explicativo da planilha automatizada', url: './docs/experiencias/ux-equipe-ux-ui-design--video-explicativo-da-planilha-automatizada.mp4' },
      { label: 'LinkedIn', url: 'https://www.linkedin.com/posts/marinamicas_como-estruturar-uma-equipe-de-uxui-design-activity-7153139346932482048-5uz0?utm_source=share&utm_medium=member_desktop&rcm=ACoAAANe7zMBR9AnRyhtHwE4_O7GlKo_ZSAGzDE' },
      { label: 'Medium', url: 'https://medium.com/@marinamicas/como-estruturar-uma-equipe-de-ux-ui-design-6e8835495b8b' },
    ],
  },
  {
    id: 'ux-minha-marca',
    slide: 32, // número do slide no PDF/PPTX de origem
    group: 'design',
    title: 'Minha marca: Marina Micas',
    date: '07/24',
    sort: '2024-07-01', // AAAA-MM-DD: só ordena os recortes na rua (do mais recente ao mais antigo)
    cover: 'ux-minha-marca.webp', // arquivo em src/assets/covers/
    summary: 'A ideia da marca veio da tulipa por conta de ser uma flor que é única em cada caule, retratando assim a singularidade do ser humano (2024).',
    tags: ['UX/UI Design', 'Branding', 'Inkscape', 'Acessibilidade', 'WCAG', 'Figma', 'Logo', 'Psicologia da cor', 'Rebranding', 'Tipografia', '2024'],
    paragraphs: [
      'Desenvolvi minha identidade visual "Marina Micas" no Inkscape e Figma, aplicando princípios de UX/UI e branding. Inspirada na elegância das tulipas, a marca usa inclinação de 21° (affordance visual de pétala) e paleta cromática estratégica, com versões acessíveis para light/dark mode (WCAG). O sistema criado mantém hierarquia visual e design language consistente, traduzindo resiliência e luxo em aplicações digitais e impressas — unindo estética e funcionalidade centrada no usuário.',
    ],
    links: [
      { label: 'LinkedIn', url: 'https://www.linkedin.com/posts/marinamicas_meu-logo-marina-micas-activity-7185822353375838208-SKFA?utm_source=share&utm_medium=member_desktop&rcm=ACoAAANe7zMBR9AnRyhtHwE4_O7GlKo_ZSAGzDE' },
    ],
  },
  {
    id: 'ux-eu-em-pixar-num-video',
    slide: 30, // número do slide no PDF/PPTX de origem
    group: 'design',
    title: 'Eu em pixar num vídeo',
    date: '05/25',
    sort: '2025-05-01', // AAAA-MM-DD: só ordena os recortes na rua (do mais recente ao mais antigo)
    cover: 'ux-eu-em-pixar-num-video.webp', // arquivo em src/assets/covers/
    tags: ['UX/UI Design', 'IA generativa', 'ChatGPT', 'Hedra', 'Vídeo', 'Ilustração', 'Avatar', '2025'],
    paragraphs: [
      'Utilizei o [ChatGPT](https://chatgpt.com/) com uma foto minha para criar uma versão em estilo Pixar.',
      'A imagem gerada foi então transformada em vídeo com a IA da [Hedra](https://www.hedra.com/), utilizando minha própria voz na narração.',
    ],
    links: [
      { label: 'LinkedIn', url: 'https://www.linkedin.com/posts/marinamicas_chatgpt-hedra-animaaexaeto-activity-7323060880957419521-f3fr?utm_source=share&utm_medium=member_desktop&rcm=ACoAAANe7zMBR9AnRyhtHwE4_O7GlKo_ZSAGzDE' },
      { label: 'Vídeo (Hedra)', url: './docs/experiencias/ux-eu-em-pixar-num-video--video-hedra.mp4' },
    ],
  },
  {
    id: 'ux-curriculos-em-tres-modelos',
    slide: 27, // número do slide no PDF/PPTX de origem
    group: 'design',
    title: 'Design em meus currículos em três modelos',
    date: '07/25',
    sort: '2025-07-01', // AAAA-MM-DD: só ordena os recortes na rua (do mais recente ao mais antigo)
    cover: 'ux-curriculos-em-tres-modelos.webp', // arquivo em src/assets/covers/
    tags: ['UX/UI Design', 'Currículo', 'Design gráfico', 'Carreira', 'Games', 'Tipografia', '2025'],
    paragraphs: [
      'Desenvolvi o processo de design para o meu currículo, criando três versões – escura, clara e criativa – com layouts, tipografias, paletas de cores e elementos gráficos personalizados (como linha do tempo, ícones de ferramentas e tema de jogo).',
      'O objetivo foi apresentar minhas experiências, formações, contatos e objetivos profissionais de forma clara e visualmente atraente para diversos gostos.',
    ],
    links: [
      { label: 'Arquivo em PDF (claro)', url: './docs/experiencias/ux-curriculos-em-tres-modelos--arquivo-em-pdf-claro.pdf' },
      { label: 'Arquivo em PDF (escuro)', url: './docs/experiencias/ux-curriculos-em-tres-modelos--arquivo-em-pdf-escuro.pdf' },
      { label: 'Arquivo em PDF (criativo)', url: 'https://drive.google.com/file/d/18hvgp5HQelXaaUTjPsUFW4F0i9gwNa1S/view?usp=sharing' },
    ],
  },
  {
    id: 'ux-meu-design-system',
    slide: 26, // número do slide no PDF/PPTX de origem
    group: 'design',
    title: 'Meu design system',
    date: '21/07/25',
    sort: '2025-07-21', // AAAA-MM-DD: só ordena os recortes na rua (do mais recente ao mais antigo)
    cover: 'ux-meu-design-system.webp', // arquivo em src/assets/covers/
    tags: ['UX/UI Design', 'Design System', 'Figma', 'HTML/CSS', 'SCSS', 'Branding', 'UX Research', 'GitHub Pages', '2025'],
    paragraphs: [
      'Estou desenvolvendo um design system para a minha marca "Marina Micas", focado em estruturar meu portfólio como produto principal, com o objetivo de organizar e apresentá-lo de maneira profissional.',
      'Conduzi todo o processo de forma independente, desde a pesquisa (desk research) e análise comparativa de funcionalidades (benchmarking) até a execução em HTML e SCSS, garantindo uma experiência coesa e completa.',
    ],
    links: [
      { label: 'Figma (desktop)', url: 'https://www.figma.com/proto/l9mjeQbwA8sjPMX53iUZMn/Meu-portf%C3%B3lio?node-id=834-7954&p=f&t=NL6j3PTynoMcZ0k7-1&scaling=contain&content-scaling=fixed&page-id=28%3A24&starting-point-node-id=834%3A7954&show-proto-sidebar=1' },
      { label: 'GitHub', url: 'https://github.com/marinamicas/designsystem' },
      { label: 'GitHub Pages', url: 'https://marinamicas.github.io/designsystem/' },
    ],
  },
  {
    id: 'ux-eu-pixar-pela-ia',
    slide: 25, // número do slide no PDF/PPTX de origem
    group: 'design',
    title: 'Eu Pixar pela IA',
    date: '30/07/25',
    sort: '2025-07-30', // AAAA-MM-DD: só ordena os recortes na rua (do mais recente ao mais antigo)
    cover: 'ux-eu-pixar-pela-ia.webp', // arquivo em src/assets/covers/
    tags: ['UX/UI Design', 'IA generativa', 'ChatGPT', 'Ilustração', 'Avatar', '2025'],
    paragraphs: [
      'Criação do meu avatar usando o [ChatGPT](https://chatgpt.com/) para converter uma fotografia minha em várias versões de personagem no estilo Pixar — com estética e‑girl.',
    ],
    links: [],
  },
  {
    id: 'ux-meu-portfolio',
    slide: 24, // número do slide no PDF/PPTX de origem
    group: 'design',
    title: 'Meu portfólio',
    date: '30/07/25',
    sort: '2025-07-30', // AAAA-MM-DD: só ordena os recortes na rua (do mais recente ao mais antigo)
    cover: 'ux-meu-portfolio.webp', // arquivo em src/assets/covers/
    tags: ['UX/UI Design', 'Figma', 'Front-end', 'HTML/CSS', 'GitHub Pages', 'Design System', 'UX Research', 'Prototipação', '2025'],
    paragraphs: [
      'Meu portfólio atual foi desenvolvido por mim em HTML e CSS (inline) e está temporariamente com as atualizações pausadas. A última versão, que foi prototipada no Figma e validada por meio de testes de usabilidade conduzidos com profissionais de UX/UI, está aguardando implementação devido a outras prioridades.',
      'Irei incorporar um [design system exclusivo](#/saiba-mais/ux-meu-design-system) — concebido e implementado integralmente por mim para ter uma experiência completa.',
      '[PROJETO DESCONTINUADO, POIS ESTÁ SENDO CONSTRUÍDO A VERSÃO GAMIFICADA]',
    ],
    links: [
      { label: 'Figma (desktop)', url: 'https://www.figma.com/proto/l9mjeQbwA8sjPMX53iUZMn/Meu-portf%C3%B3lio?node-id=1175-12109&t=CTHllAPuIwtzGB5Q-1&scaling=contain&content-scaling=fixed&page-id=104%3A37&starting-point-node-id=1175%3A12109&show-proto-sidebar=1' },
      { label: 'Figma (mobile)', url: 'https://www.figma.com/proto/l9mjeQbwA8sjPMX53iUZMn/Meu-portf%C3%B3lio?node-id=1364-9319&t=CTHllAPuIwtzGB5Q-1&scaling=contain&content-scaling=fixed&page-id=104%3A37&starting-point-node-id=1364%3A9319&show-proto-sidebar=1' },
      { label: 'GitHub', url: 'https://github.com/marinamicas/marinamicas' },
      { label: 'GitHub Pages', url: 'https://marinamicas.github.io/marinamicas/' },
    ],
  },
  /* ══════════ DIVERSOS · 22 recortes ══════════ */
  {
    id: 'div-carta-de-recomendacao-anp',
    slide: 48, // número do slide no PDF/PPTX de origem
    group: 'diversos',
    title: 'Carta de recomendação da ANP',
    date: '27/02/09',
    sort: '2009-02-27', // AAAA-MM-DD: só ordena os recortes na rua (do mais recente ao mais antigo)
    cover: 'div-carta-de-recomendacao-anp.webp', // arquivo em src/assets/covers/
    tags: ['Diversos', 'Reconhecimento', 'Carreira', 'Setor público', 'ANP', 'Web design', '2009'],
    paragraphs: [
      'Em 27 de fevereiro de 2009, recebi da [ANP](https://www.gov.br/anp/pt-br) uma carta de recomendação assinada por Eduardo de Godoy Assumpção, elogiando minha excelência, diligência e profissionalismo na preparação, montagem e atualização do portal da ANP, com destaque às informações das Oitava, Nona e Décima Rodadas de licitações.',
    ],
    links: [
      { label: 'Arquivo em JPG (carta de recomendação)', url: './docs/experiencias/div-carta-de-recomendacao-anp--arquivo-em-jpg-carta-de-recomendacao.jpg' },
    ],
  },
  {
    id: 'div-jogo-das-diagonais',
    slide: 43, // número do slide no PDF/PPTX de origem
    group: 'diversos',
    title: 'Protótipo Analógico para a criação do Jogo das Diagonais à Aprendizagem Metacognitiva com Arquitetura de Game Inteligente',
    short: 'Jogo das Diagonais', // título curto (cartão 3D e lista); o título completo aparece em “Saiba Mais”
    date: '29/10 a 01/11/18',
    sort: '2018-11-01', // AAAA-MM-DD: só ordena os recortes na rua (do mais recente ao mais antigo)
    cover: 'div-jogo-das-diagonais.webp', // arquivo em src/assets/covers/
    summary: 'Proponho um modelo de aprendizado lúdico com games inteligentes usando conteúdos reais em várias áreas, conectando teorias e conceitos (2018).',
    tags: ['Diversos', 'Congresso', 'Artigo científico', 'Games', 'Educação', 'SBGames', 'Aprendizagem metacognitiva', 'Cognição', 'Design interativo', 'Game educativo', 'Game inteligente', 'Mapa mental', 'Protótipo analógico', 'Tridimensão da aprendizagem', '2018'],
    paragraphs: [
      'O artigo científico que escrevi propõe um modelo para criar jogos inteligentes com conteúdos reais de várias áreas do conhecimento, criando conexões entre teorias e conceitos para um aprendizado natural em um ambiente lúdico, com jogadores criativos e artísticos.',
      'Ele foi publicado na trilha de Short Papers do [SBGames 2018](https://www.sbgames.org/sbgames2018/), em Foz do Iguaçú.',
    ],
    links: [
      { label: 'Publicado na SBGames 2018', url: 'https://www.sbgames.org/sbgames2018/files/papers/ArtesDesignShort/187081.pdf' },
      { label: 'Arquivo em PDF (apresentação)', url: './docs/experiencias/div-jogo-das-diagonais--arquivo-em-pdf-apresentacao.pdf' },
    ],
  },
  {
    id: 'div-icones-inteligentes',
    slide: 44, // número do slide no PDF/PPTX de origem
    group: 'diversos',
    title: 'Utilizando Ícones Inteligentes para Estabelecer Estratégias na Aprendizagem',
    short: 'Ícones Inteligentes', // título curto (cartão 3D e lista); o título completo aparece em “Saiba Mais”
    date: '05/11/18',
    sort: '2018-11-05', // AAAA-MM-DD: só ordena os recortes na rua (do mais recente ao mais antigo)
    cover: 'div-icones-inteligentes.webp', // arquivo em src/assets/covers/
    summary: 'Destaco a importância de criar uma exibição para ícones inteligentes dos nossos arquivos digitais, organizando e centralizando a aprendizagem (2018).',
    tags: ['Diversos', 'Congresso', 'Artigo científico', 'Educação', 'UFRJ', 'IFES', 'Arquivo digital', 'Cognição', 'Ícone inteligente', 'Mapa mental', 'Repositório digital', '2018'],
    paragraphs: [
      'Este artigo, que escrevi para o congresso [Scientiarum Historia XI: Sacudindo a Poeira (UFRJ)](https://eventos.ufrj.br/evento/xi-scientiarum-historia/), foi um trabalho desenvolvido durante o curso de aperfeiçoamento em Tecnologia da Informação no [IFES](https://www.ifes.edu.br/).',
      'Nele, discuto a importância de criar uma opção de exibição para ícones inteligentes em nossos arquivos digitais, visando atuar como um meio tanto organizador quanto centralizador de conteúdos para facilitar o processo de aprendizagem.',
    ],
    links: [
      { label: 'Publicado na revista Scientiarum Historia', url: 'https://revistas.hcte.ufrj.br/index.php/RevistaSH/article/view/213' },
      { label: 'Arquivo em PDF (apresentação)', url: './docs/experiencias/div-icones-inteligentes--arquivo-em-pdf-apresentacao.pdf' },
    ],
  },
  {
    id: 'div-letras-para-musicar',
    slide: 31, // número do slide no PDF/PPTX de origem
    group: 'diversos',
    title: 'Letras para musicar',
    date: '31/07/24',
    sort: '2024-07-31', // AAAA-MM-DD: só ordena os recortes na rua (do mais recente ao mais antigo)
    cover: 'div-letras-para-musicar.webp', // arquivo em src/assets/covers/
    tags: ['Diversos', 'Música', 'IA generativa', 'Udio', 'Escrita', '2024'],
    paragraphs: [
      'Todas as letras deste projeto foram criadas por mim em 2013, mas apenas a letra Ctrl+Alt+Del foi musicalizada, utilizando a inteligência artificial do [Udio](https://www.udio.com/).',
    ],
    links: [
      { label: 'Arquivo em PDF (de todas as letras que criei)', url: './docs/experiencias/div-letras-para-musicar--arquivo-em-pdf-de-todas-as-letras-que-criei.pdf' },
      { label: 'Ouvir na versão pop rock (Udio)', url: './docs/experiencias/div-letras-para-musicar--ouvir-na-versao-pop-rock-udio.mp3' },
      { label: 'Ouvir na versão metal (Udio)', url: './docs/experiencias/div-letras-para-musicar--ouvir-na-versao-metal-udio.mp3' },
      { label: 'Ouvir na versão reggae (Udio)', url: './docs/experiencias/div-letras-para-musicar--ouvir-na-versao-reggae-udio.mp3' },
    ],
  },
  {
    id: 'div-oficina-engenharia-de-prompt',
    slide: 29, // número do slide no PDF/PPTX de origem
    group: 'diversos',
    title: 'Oficina de Engenharia de Prompt de IA na prática',
    date: '12/05/25',
    sort: '2025-05-12', // AAAA-MM-DD: só ordena os recortes na rua (do mais recente ao mais antigo)
    cover: 'div-oficina-engenharia-de-prompt.webp', // arquivo em src/assets/covers/
    tags: ['Diversos', 'Oficina', 'Docência', 'IA', 'Prompt', 'Educação', 'FAETERJ', '2025'],
    paragraphs: [
      'Ministrei a oficina presencial na [Jornada Acadêmica 2025](http://www.faeterj-paracambi.com.br/bind/wp-content/uploads/2025/05/Folder_Jornada.pdf) "Sociedade, Saberes e Democratização do Conhecimento", realizada no laboratório de informática da [FAETERJ Paracambi](http://faeterj-paracambi.com.br/).',
      'Durante a atividade, os participantes praticaram os conceitos apresentados diretamente nos computadores, aplicando o conhecimento compartilhado.',
    ],
    links: [
      { label: 'Arquivo em PDF (apresentação)', url: './docs/experiencias/div-oficina-engenharia-de-prompt--arquivo-em-pdf-apresentacao.pdf' },
      { label: 'LinkedIn', url: 'https://www.linkedin.com/posts/marinamicas_oficina-de-engenharia-de-prompt-de-ia-na-activity-7326646460261785600-9BVQ?utm_source=share&utm_medium=member_desktop&rcm=ACoAAANe7zMBR9AnRyhtHwE4_O7GlKo_ZSAGzDE' },
    ],
  },
  {
    id: 'div-ebook-tulipas-no-milharal',
    slide: 28, // número do slide no PDF/PPTX de origem
    group: 'diversos',
    title: 'E-book: Tulipas no milharal 🌷🌾',
    date: '23/05/25',
    sort: '2025-05-23', // AAAA-MM-DD: só ordena os recortes na rua (do mais recente ao mais antigo)
    cover: 'div-ebook-tulipas-no-milharal.webp', // arquivo em src/assets/covers/
    tags: ['Diversos', 'E-book', 'IA', 'IA generativa', 'Gamma', 'DIO', '2025'],
    paragraphs: [
      'Nesse desafio da [DIO](https://www.dio.me/), com auxilio de várias ferramentas de IA, eu criei esse [mini e-book](https://tulipas-no-milharal-g5mmfsl.gamma.site/)!',
      'Demorei menos de 24 horas para elaborar toda a ideia, e dois dias para de fato concluir esse projeto.',
    ],
    links: [
      { label: 'E-book (Gamma)', url: 'https://tulipas-no-milharal-g5mmfsl.gamma.site/' },
      { label: 'GitHub', url: 'https://github.com/marinamicas/lab-natty-or-not/blob/main/README.md' },
      { label: 'LinkedIn', url: 'https://www.linkedin.com/posts/marinamicas_labdionattyornot-ia-genai-activity-7330311749063127040-IORR?utm_source=share&utm_medium=member_desktop&rcm=ACoAAANe7zMBR9AnRyhtHwE4_O7GlKo_ZSAGzDE' },
    ],
  },
  {
    id: 'div-hackathon-ia-coppe-ufrj',
    slide: 23, // número do slide no PDF/PPTX de origem
    group: 'diversos',
    title: '1º lugar no Hackathon de IA da COPPE/UFRJ na saúde pública',
    short: '1º lugar no Hackathon de IA da COPPE/UFRJ', // título curto (cartão 3D e lista); o título completo aparece em “Saiba Mais”
    date: '10 a 12/10/25',
    sort: '2025-10-12', // AAAA-MM-DD: só ordena os recortes na rua (do mais recente ao mais antigo)
    cover: 'div-hackathon-ia-coppe-ufrj.webp', // arquivo em src/assets/covers/
    tags: ['Diversos', 'Hackathon', 'Reconhecimento', 'IA', 'Saúde', 'SUS', 'Gestão de projetos', 'UFRJ', '2025'],
    paragraphs: [
      'Minha equipe conquistou o primeiro lugar no desafio de ideias inovadoras utilizando IA, com uma API funcional, para a melhoria do Sistema Único de Saúde (SUS). Atuei como gerente de projeto, e as perguntas que realizei aos representantes do SUS foram cruciais para que desenvolvêssemos a solução pertinente, o que nos garantiu o 1º lugar. Nosso projeto consiste em automatizar a regulação dos processos de agendamento para pacientes, utilizando agentes inteligentes em todo o fluxo.',
    ],
    links: [
      { label: 'Instagram', url: 'https://www.instagram.com/reel/DPsJDeRCAun/?utm_source=ig_web_copy_link' },
      { label: 'COPPE/UFRJ', url: 'https://coppe.ufrj.br/planeta-coppe/com-tecnologia-para-aperfeicoar-a-regulacao-do-sus-equipe-com-aluna-da-coppe-conquista-o-hkia2025/' },
      { label: 'LinkedIn (COPPE/UFRJ)', url: 'https://www.linkedin.com/posts/coppe-ufrj_inovaaexaeto-tecnologia-saaeqde-activity-7384672063002800128-vcfo?utm_source=share&utm_medium=member_desktop&rcm=ACoAAANe7zMBR9AnRyhtHwE4_O7GlKo_ZSAGzDE' },
      { label: 'LinkedIn', url: 'https://www.linkedin.com/posts/marinamicas_hackathon-ia-2025-coppe-ufrj-activity-7386535018329759744-eZzO?utm_source=share&utm_medium=member_desktop&rcm=ACoAAANe7zMBR9AnRyhtHwE4_O7GlKo_ZSAGzDE' },
      { label: 'GitHub', url: 'https://github.com/inc-coppe/Solucoes-Hackathon-IA-Coppe-2025-Grupo-9' },
    ],
  },
  {
    id: 'div-design-generativo',
    slide: 22, // número do slide no PDF/PPTX de origem
    group: 'diversos',
    title: 'Design Generativo - Inteligência Artificial na Construção de Conteúdo Visuais',
    short: 'Design Generativo com IA', // título curto (cartão 3D e lista); o título completo aparece em “Saiba Mais”
    date: '22/10/25',
    sort: '2025-10-22', // AAAA-MM-DD: só ordena os recortes na rua (do mais recente ao mais antigo)
    cover: 'div-design-generativo.webp', // arquivo em src/assets/covers/
    tags: ['Diversos', 'Palestra', 'Docência', 'IA', 'IA generativa', 'ChatGPT', 'Udio', 'Hedra', 'Gamma', 'Gamificação', 'Vídeo', 'Educação', '2025'],
    paragraphs: [
      'Ministrei essa palestra presencial na [1ª Semana Municipal de Ciência, Tecnologia e Inovação](https://www.even3.com.br/smctip-638355/) na [Fábrica do Conhecimento](https://paracambi.rj.gov.br/turismo/) em Paracambi/RJ.',
      'O conteúdo abordou 4 recursos de IAs generativas ([ChatGPT](https://chatgpt.com/) | [Udio](https://www.udio.com/) | [Hedra](https://www.hedra.com/app/video) | [Gamma](https://gamma.app/pt-br)) e incluiu uma dinâmica de gamificação para que os participantes interagissem, resultando no [site no Gamma sobre o Design Generativo](https://design-generativo-wmkvbrz.gamma.site/) com o vídeo ao lado.',
    ],
    links: [
      { label: 'Arquivo em PDF', url: './docs/experiencias/div-design-generativo--arquivo-em-pdf.pdf' },
      { label: 'LinkedIn', url: 'https://www.linkedin.com/posts/marinamicas_design-generativo-ia-na-constru%C3%A7%C3%A3o-de-conte%C3%BAdos-activity-7389013774491590656-7bI6?utm_source=share&utm_medium=member_desktop&rcm=ACoAAANe7zMBR9AnRyhtHwE4_O7GlKo_ZSAGzDE' },
      { label: 'Divulgação no site da prefeitura', url: 'https://paracambi.rj.gov.br/semctip2025/' },
      { label: 'Vídeo da palestra', url: './docs/experiencias/div-design-generativo--video-da-palestra.mp4' },
    ],
  },
  {
    id: 'div-seminario-inova-ia-2025',
    slide: 19, // número do slide no PDF/PPTX de origem
    group: 'diversos',
    title: 'Seminário INOVA IA 2025',
    date: '25 e 26/11/25',
    sort: '2025-11-26', // AAAA-MM-DD: só ordena os recortes na rua (do mais recente ao mais antigo)
    cover: 'div-seminario-inova-ia-2025.webp', // arquivo em src/assets/covers/
    tags: ['Diversos', 'Evento', 'IA', 'Pesquisa científica', 'Ética', '2025'],
    paragraphs: [
      'O ponto mais marcante da minha experiência no Seminário INOVA IA 2025 — evento idealizado pela Riosoft com o propósito de fomentar o uso responsável, ético e seguro da inteligência artificial na pesquisa científica — foi a reflexão que desenvolvi a partir dos painéis: passei a questionar o potencial da IA de ir além do processamento de dados e manifestar habilidades de metacognição e autorreflexão, avaliando e ajustando seus próprios métodos de raciocínio científico.',
    ],
    links: [
      { label: 'Site oficial', url: 'https://inova.ia.br/' },
      { label: 'Youtube', url: 'https://www.youtube.com/@Inova-Inteligencia-Artificial' },
      { label: 'Instagram', url: 'https://www.instagram.com/inova_ia/' },
      { label: 'LinkedIn', url: 'https://lnkd.in/p/eksFF4NM' },
    ],
  },
  {
    id: 'div-seminario-ia-fronteira-educacao',
    slide: 18, // número do slide no PDF/PPTX de origem
    group: 'diversos',
    title: 'Seminário de IA de Fronteira e Educação 2026',
    date: '27/04/26',
    sort: '2026-04-27', // AAAA-MM-DD: só ordena os recortes na rua (do mais recente ao mais antigo)
    cover: 'div-seminario-ia-fronteira-educacao.webp', // arquivo em src/assets/covers/
    tags: ['Diversos', 'Evento', 'IA', 'Educação', 'UFRJ', 'Setor público', 'SMCT-Rio', '2026'],
    paragraphs: [
      'representei a Secretaria Municipal de Ciência e Tecnologia do Rio de Janeiro no seminário IA de Fronteira e Educação — evento organizado pelo CBAE/UFRJ em parceria com instituições como o SINEPE Rio e o Colégio Andrews para debater os impactos da tecnologia na aprendizagem e no mercado de trabalho. Atualmente, dou continuidade a esse projeto de forma interna com os participantes envolvidos, desenvolvendo um trabalho mais profundo sobre o tema através de uma rica troca colaborativa que integra diversos níveis de conhecimento para construir soluções reais para o futuro da educação nesse univrso da IA.',
    ],
    links: [
      { label: 'Página da divulgação', url: 'https://iadefronteiraeeducacao.com/' },
      { label: 'Instagram', url: 'https://www.instagram.com/p/DXpso_dFS0Q/' },
      { label: 'Youtube', url: 'https://www.youtube.com/watch?v=kPXhqDrFGDo' },
    ],
  },
  {
    id: 'div-seminario-ia-gestao-publica',
    slide: 17, // número do slide no PDF/PPTX de origem
    group: 'diversos',
    title: 'Seminário de Inteligência Artificial em Gestão Pública - Benchmarking Global',
    short: 'Seminário de IA em Gestão Pública', // título curto (cartão 3D e lista); o título completo aparece em “Saiba Mais”
    date: '06/05/26',
    sort: '2026-05-06', // AAAA-MM-DD: só ordena os recortes na rua (do mais recente ao mais antigo)
    cover: 'div-seminario-ia-gestao-publica.webp', // arquivo em src/assets/covers/
    tags: ['Diversos', 'Evento', 'IA', 'Setor público', 'Benchmarking', '2026'],
    paragraphs: [
      'Tive a oportunidade de participar do Seminário de Inteligência Artificial em Gestão Pública – Benchmarking Global, promovido pela Prefeitura do Rio de Janeiro, onde foram apresentados cases internacionais das cidades de Londres, Memphis, London (Canadá), além de iniciativas da França e da ONU (UNITAC). Acompanhar essas experiências reforçou que o principal desafio da gestão pública é escolher com precisão os problemas a serem resolvidos e corrigir os gargalos operacionais antes de adotar a tecnologia.',
    ],
    links: [
      { label: 'LinkedIn - post 1', url: 'https://lnkd.in/p/dqVKg5DH' },
      { label: 'LinkedIn - post 2', url: 'https://lnkd.in/p/eDKPCBPH' },
    ],
  },
  {
    id: 'div-claude-impact-lab-rio',
    slide: 16, // número do slide no PDF/PPTX de origem
    group: 'diversos',
    title: 'Claude Impact Lab Rio de Janeiro',
    date: '24/05/26',
    sort: '2026-05-24', // AAAA-MM-DD: só ordena os recortes na rua (do mais recente ao mais antigo)
    cover: 'div-claude-impact-lab-rio.webp', // arquivo em src/assets/covers/
    tags: ['Diversos', 'Hackathon', 'Reconhecimento', 'Claude', 'IA', 'IA generativa', 'Saúde', 'SUS', 'Setor público', 'Evento', '2026'],
    paragraphs: [
      'Tive o orgulho de participar da primeira edição do Claude Impact Lab no Brasil, patrocinado pela Anthropic, ao lado de dois parceiros de guerra em hackathons.',
      'Passamos um dia inteiro imersos criando uma solução para a saúde da cidade, focada em auxiliar os agentes de saúde do SUS. Não levamos o troféu para casa, mas ficamos entre os 3 finalistas! O aprendizado e a vivência dessa imersão já fazem dessa conquista uma grande vitória.',
    ],
    links: [
      { label: 'Página da divulgação', url: 'https://www.eventosdemarketing.com.br/evento/claude-impact-lab-rio-de-janeiro' },
      { label: 'Notícia', url: 'https://prefeitura.rio/desenvolvimento-economico/cidade-do-rio-recebe-primeira-edicao-brasileira-do-claude-impact-lab/' },
      { label: 'LinkedIn', url: 'https://lnkd.in/p/dbBDPu5k' },
    ],
  },
  {
    id: 'div-comunicacao-360',
    slide: 15, // número do slide no PDF/PPTX de origem
    group: 'diversos',
    title: 'Treinamento Comunicação 360° – Nível Gigantes das Vendas',
    short: 'Comunicação 360° – Gigantes das Vendas', // título curto (cartão 3D e lista); o título completo aparece em “Saiba Mais”
    date: '30/05/26',
    sort: '2026-05-30', // AAAA-MM-DD: só ordena os recortes na rua (do mais recente ao mais antigo)
    cover: 'div-comunicacao-360.webp', // arquivo em src/assets/covers/
    tags: ['Diversos', 'Curso', 'Comunicação', 'Oratória', 'Vendas', '2026'],
    paragraphs: [
      'Aprender sobre estratégia, posicionamento, oratória e construção de autoridade na prática já é transformador, mas fazer isso ao lado desse trio — Wagner Montes Filho, Ana Rebello e Flávia Mello — torna tudo ainda melhor. Eles são extremamente divertidos, dinâmicos e conseguem entregar um conteúdo denso e de altíssimo nível de forma leve, prazerosa e descontraída. Com certeza, um dia de imersão que virou a chave sobre como dominar a comunicação para vender com mais presença e impacto!',
    ],
    links: [
      { label: 'Instagram', url: 'https://www.instagram.com/p/DW94ozSkePS/' },
      { label: 'LinkedIn', url: 'https://lnkd.in/p/e3BWKznC' },
    ],
  },
  {
    id: 'div-rio2c',
    slide: 14, // número do slide no PDF/PPTX de origem
    group: 'diversos',
    title: 'Rio2C',
    date: '31/05/26',
    sort: '2026-05-31', // AAAA-MM-DD: só ordena os recortes na rua (do mais recente ao mais antigo)
    cover: 'div-rio2c.webp', // arquivo em src/assets/covers/
    tags: ['Diversos', 'Evento', 'Indústria criativa', '2026'],
    paragraphs: [
      'Minha experiência no Rio2C, na Cidade das Artes, foi extremamente enriquecedora ao acompanhar a programação da Festivalia, assistindo a palestras marcantes como “Do Like Ao Lucro” e “Criatividade e Bem-Estar”, além de debates sobre o futuro da indústria criativa e leis de incentivo; no entanto, apesar do excelente conteúdo apresentado, senti falta de coisas mais criativas, algo que esperava devido ao próprio nome do evento.',
    ],
    links: [
      { label: 'Site oficial', url: 'https://www.rio2c.com/' },
      { label: 'Notícia', url: 'https://g1.globo.com/rj/rio-de-janeiro/noticia/2026/05/26/rio2c-2026-comeca-na-cidade-das-artes.ghtml' },
      { label: 'LinkedIn', url: 'https://lnkd.in/p/eUYw7WJu' },
    ],
  },
  {
    id: 'div-web-summit-rio-2026',
    slide: 13, // número do slide no PDF/PPTX de origem
    group: 'diversos',
    title: 'Web Summit 2026',
    date: '09 a 11/06/26',
    sort: '2026-06-11', // AAAA-MM-DD: só ordena os recortes na rua (do mais recente ao mais antigo)
    cover: 'div-web-summit-rio-2026.webp', // arquivo em src/assets/covers/
    tags: ['Diversos', 'Evento', 'Dados', 'Inovação', 'Mapa da Inovação Carioca', 'Setor público', 'SMCT-Rio', '2026'],
    paragraphs: [
      'Vivenciei a experiência de atuar na Secretaria Municipal de Ciência, Tecnologia e Inovação do Rio participando da idealização e do mapeamento de dados do Mapa da Inovação Carioca, uma plataforma interativa construída em menos de quatro semanas em parceria com a empresa Be! Interactive e apresentada no Web Summit para conectar o setor público, a iniciativa privada e o ecossistema de inovação carioca.',
    ],
    links: [
      { label: 'Site oficial', url: 'https://rio.websummit.com/pt-br/' },
      { label: 'Instagram', url: 'https://www.instagram.com/p/DZfd4LEFKaD/' },
      { label: 'Notícia', url: 'https://oglobo.globo.com/rio/web-summit-rio/noticia/2026/06/11/america-latina-ve-oportunidades-na-ia-mas-enfrenta-desafios-para-acompanhar-lideres-da-nova-corrida-tecnologica.ghtml' },
      { label: 'LinkedIn', url: 'https://lnkd.in/p/dbBJNTV4' },
    ],
  },
  {
    id: 'div-agente-nicole',
    slide: 12, // número do slide no PDF/PPTX de origem
    group: 'diversos',
    title: 'Agente Nicole: agente de inteligência artificial das Naves do Conhecimento',
    short: 'Agente Nicole: IA das Naves do Conhecimento', // título curto (cartão 3D e lista); o título completo aparece em “Saiba Mais”
    date: '27/06/26',
    sort: '2026-06-27', // AAAA-MM-DD: só ordena os recortes na rua (do mais recente ao mais antigo)
    cover: 'div-agente-nicole.webp', // arquivo em src/assets/covers/
    tags: ['Diversos', 'Mentoria', 'IA', 'Agentes de IA', 'Azure AI Foundry', 'Naves do Conhecimento', 'UniCarioca', 'GitHub Pages', 'Setor público', 'SMCT-Rio', '2026'],
    paragraphs: [
      'Tive o orgulho de atuar no Programa Agent.IA da [Centro Universitário UniCarioca](https://www.unicarioca.edu.br/) mentorando e co-desenvolvendo o projeto da Agente Nicole, junto a um grupo de 4 alunos, focando na criação de uma IA anfitriã para as Naves do Conhecimento pertencente a [Secretaria Municipal de Ciência, Tecnologia e Inovação do Rio de Janeiro](https://cienciaetecnologia.prefeitura.rio/) (SMCT-RJ) desenvolvida via Azure AI Foundry — projeto que se conecta com minha atuação como Analista de Projetos de IA e UX/UI Designer na Secretaria.',
    ],
    links: [
      { label: 'GitHub', url: 'https://github.com/projeto-nave/POC/blob/main/README.md' },
      { label: 'GitHub Pages', url: 'https://projeto-nave.github.io/POC/' },
      { label: 'LinkedIn', url: 'https://www.linkedin.com/posts/marinamicas_inteligenciaartificial-uxui-azureaifoundry-activity-7478503046839365632-gF0u?utm_source=share&utm_medium=member_desktop&rcm=ACoAAANe7zMBR9AnRyhtHwE4_O7GlKo_ZSAGzDE' },
      { label: 'Certificado da mentoria', url: 'https://drive.google.com/file/d/1k4eSSch1LUaYGGR9J5z1KRHKVbRp-JRj/view?usp=sharing' },
    ],
  },
  {
    id: 'div-sbpc-78-reuniao-anual',
    slide: 11, // número do slide no PDF/PPTX de origem
    group: 'diversos',
    title: '78ª Reunião Anual da Sociedade Brasileira para o Progresso da Ciência (SBPC)',
    short: '78ª Reunião Anual da SBPC', // título curto (cartão 3D e lista); o título completo aparece em “Saiba Mais”
    date: '30/07/26',
    sort: '2026-07-30', // AAAA-MM-DD: só ordena os recortes na rua (do mais recente ao mais antigo)
    cover: 'div-sbpc-78-reuniao-anual.webp', // arquivo em src/assets/covers/
    tags: ['Diversos', 'Evento', 'Congresso', 'Inovação', 'Mapa da Inovação Carioca', 'Unity', 'Setor público', 'SMCT-Rio', '2026'],
    paragraphs: [
      'Como profissional da SMCT-Rio, foi gratificante atuar como expositora na 78ª Reunião Anual da SBPC apresentando o Mapa da Inovação Carioca, projeto desenvolvido em Unity que ajudei a idealizar. Durante o evento, demonstrei a plataforma para a influenciadora de hotelaria Letícia, que interagiu pesquisando locais como o Arpoador e o AquaRio, tornando enriquecedora a experiência de ver uma solução que participei sendo exibida e utilizada na prática.',
    ],
    links: [
      { label: 'Site oficial', url: 'https://ra.sbpcnet.org.br/78RA/' },
      { label: 'Instagram da influencer', url: 'https://www.instagram.com/p/Dbb9z6kNLTV/' },
      { label: 'LinkedIn', url: 'https://lnkd.in/p/e2HufGtm' },
    ],
  },
  {
    id: 'div-rio-innovation-week',
    slide: 10, // número do slide no PDF/PPTX de origem
    group: 'diversos',
    title: 'Rio Innovation Week (RIW) - 6ª Edição',
    date: '04 a 07/08/26',
    sort: '2026-08-07', // AAAA-MM-DD: só ordena os recortes na rua (do mais recente ao mais antigo)
    cover: 'div-rio-innovation-week.webp', // arquivo em src/assets/covers/
    tags: ['Diversos', 'Evento', 'Inovação', 'IA', 'Arte', 'Design gráfico', '2026'],
    paragraphs: [
      'Vivenciei na prática como arte, design e tecnologia se conectam para construir o futuro com uma experiência incrivelmente enriquecedora e inspiradora. Além de acompanhar painéis sobre inovação e conferir a divulgação do livro da Tatiana Roque, “[A máquina e nós: Promessas e armadilhas da inteligência artificial](https://www.amazon.com.br/Livros-Tatiana-Roque/s?rh=n%3A6740748011%2Cp_27%3ATatiana%2BRoque)”. Fui profundamente impactada pela reflexão “A arte antecipa a tecnologia?” e tive a satisfação de colaborar diretamente auxiliando no design do pôster do aluno Thiago Pio, da FAETERJ-Rio que fez exposição no evento.',
    ],
    links: [
      { label: 'Site oficial', url: 'https://rioinnovationweek.com.br/' },
      { label: 'Notícia', url: 'https://gente.globo.com/colecao/festivais-de-conhecimento/texto/globo-no-rio-innovation-week-2026.ghtml' },
      { label: 'Instagram', url: 'https://www.instagram.com/reels/DeQCnwXCrj4/' },
      { label: 'LinkedIn', url: 'https://lnkd.in/p/dpMD55mQ' },
    ],
  },
  {
    id: 'div-festival-ciencia-viva-zona-oeste',
    slide: 9, // número do slide no PDF/PPTX de origem
    group: 'diversos',
    title: 'Festival da Ciência Viva Zona Oeste',
    date: '14/08/26',
    sort: '2026-08-14', // AAAA-MM-DD: só ordena os recortes na rua (do mais recente ao mais antigo)
    cover: 'div-festival-ciencia-viva-zona-oeste.webp', // arquivo em src/assets/covers/
    tags: ['Diversos', 'Evento', 'Educação', 'Impressão 3D', 'Naves do Conhecimento', 'Setor público', 'SMCT-Rio', '2026'],
    paragraphs: [
      'Minha atuação no estande da Secretaria Municipal de Ciência, Tecnologia e Inovação (SMCT) no Festival da Ciência Viva Zona Oeste foi uma oportunidade incrível de conectar a população com o futuro da tecnologia. Durante o evento, atuei na divulgação dos diversos cursos gratuitos oferecidos pelas Naves do Conhecimento e coordenei a ação de ativação: após preencherem o formulário de cadastro, os visitantes ganhavam um chaveiro exclusivo impresso ao vivo em uma das nossas impressoras 3D, uma demonstração prática dos recursos e habilidades que os alunos aprendem a operar nos próprios cursos de fabricação digital das Naves.',
    ],
    links: [
      { label: 'Página da divulgação', url: 'https://cienciaetecnologia.prefeitura.rio/noticias/festival-da-ciencia-viva-zona-oeste-2026-promove-ciencia-tecnologia-e-inovacao-no-parque-oeste/' },
      { label: 'Notícia', url: 'https://diariodorio.com/parque-oeste-recebe-festival-da-ciencia-com-atividades-gratuitas-nesta-sexta-feira/index.html' },
      { label: 'Instagram', url: 'https://www.instagram.com/reel/DcCdpLsqCWH/?utm_source=ig_web_copy_link&dlrf=MzRlODBiNWFlZA==&srtk=MzRlODBiNWFlZA==' },
      { label: 'LinkedIn', url: 'https://lnkd.in/p/d-Tz5djE' },
    ],
  },
  {
    id: 'div-health-tech-summit-rio',
    slide: 8, // número do slide no PDF/PPTX de origem
    group: 'diversos',
    title: 'Health Tech Summit Rio',
    date: '23 e 24/09/26',
    sort: '2026-09-24', // AAAA-MM-DD: só ordena os recortes na rua (do mais recente ao mais antigo)
    cover: 'div-health-tech-summit-rio.webp', // arquivo em src/assets/covers/
    tags: ['Diversos', 'Evento', 'Saúde', 'Impressão 3D', 'Inovação', '2026'],
    paragraphs: [
      'Me encantei com as discussões sobre a “geração prateada” — termo que amei —, e fiquei completamente apaixonada pela apresentação do Dr. Heron Werner, que demonstrou o verdadeiro impacto social da tecnologia ao usar a impressão 3D para proporcionar a gestantes cegas a incrível experiência de sentir o crescimento de seus bebês, iniciativa emocionante que vale a pena conferir no Instagram dele: [Médico brasileiro usa impressão 3D para ajudar pais cegos a sentirem a ultrassom do bebê](https://www.instagram.com/p/CVD_rqLJAMV/).',
    ],
    links: [
      { label: 'Página da divulgação', url: 'https://assespro.rio/healthtech2026' },
      { label: 'Notícia', url: 'https://www.barralegal.com.br/barra-recreio-zona-oeste/assespro-rj-promove-6a-edicao-do-healthtech-summit-rio' },
      { label: 'Instagram', url: 'https://www.instagram.com/p/DdRb2dxIPqr/' },
      { label: 'LinkedIn', url: 'https://lnkd.in/p/dBeRFs27' },
    ],
  },
  {
    id: 'div-fisweek-2026',
    slide: 5, // número do slide no PDF/PPTX de origem
    group: 'diversos',
    title: 'FISWEEK 2026',
    date: '11 a 13/11/26',
    sort: '2026-11-13', // AAAA-MM-DD: só ordena os recortes na rua (do mais recente ao mais antigo)
    cover: 'div-fisweek-2026.webp', // arquivo em src/assets/covers/
    tags: ['Diversos', 'Evento', 'Saúde', 'Inovação', 'Startups', 'Fotografia', 'Setor público', 'SMCT-Rio', '2026'],
    paragraphs: [
      'Participei representando a [Secretaria Municipal de Ciência, Tecnologia e Inovação do Rio de Janeiro](https://cienciaetecnologia.prefeitura.rio/) no Festival de Inovação, Criatividade, Cultura e Tendências da Saúde da América Latina, realizado na Marina da Glória/RJ, onde realizei a cobertura fotográfica na Área de Mentoria “Startups e Governo: Como transformar soluções inovadoras em oportunidades no setor público”, além de atuar no mapeamento de possíveis startups que se enquadrem no [Desafio Rio e no Rio.IA Hub Saúde](https://cienciaetecnologia.prefeitura.rio/rio-ia-hub-lanca-na-fisweek-novo-edital-que-conecta-startups-aos-desafios-do-setor-da-saude/).',
    ],
    links: [
      { label: 'Site oficial', url: 'https://fis.org.br/fisweek' },
      { label: 'LinkedIn', url: 'https://lnkd.in/p/ddBx6DDu' },
    ],
  },
  {
    id: 'div-ia-para-elas',
    slide: 6, // número do slide no PDF/PPTX de origem
    group: 'diversos',
    title: 'Programa IA para Elas',
    date: '14/11/26',
    sort: '2026-11-14', // AAAA-MM-DD: só ordena os recortes na rua (do mais recente ao mais antigo)
    cover: 'div-ia-para-elas.webp', // arquivo em src/assets/covers/
    tags: ['Diversos', 'Docência', 'IA', 'Agentes de IA', 'Canva', 'Educação', 'Currículo', 'Mulheres na tecnologia', 'UFRJ', 'Setor público', 'SMCT-Rio', '2026'],
    paragraphs: [
      'Ministrei duas aulas no IA para Elas — iniciativa de formação em tecnologia da UFRJ, [Secretaria Municipal de Ciência, Tecnologia e Inovação do Rio de Janeiro](https://cienciaetecnologia.prefeitura.rio/) (SMCT-RJ) e [Ministério das Mulheres](https://www.gov.br/mulheres/pt-br) voltada à autonomia feminina. Abordei o uso de Agentes de IA e orientei a criação de apresentações no [Canva](https://www.canva.com/pt_br/), canalizadas no desenvolvimento de uma revista digital com as trajetórias das alunas, startups fictícias e currículos. Uma experiência realizadora de troca e fortalecimento do conhecimento.',
    ],
    links: [
      { label: 'Notícia', url: 'https://cienciaetecnologia.prefeitura.rio/noticias/curso-gratuito-de-inteligencia-artificial-para-mulheres/' },
      { label: 'Instagram', url: 'https://www.instagram.com/reel/DcV3MfdOCno/' },
      { label: 'Conteúdo ministrado', url: './docs/experiencias/div-ia-para-elas--conteudo-ministrado.pdf' },
      { label: 'LinkedIn 1', url: 'https://lnkd.in/p/dSGJfyvk' },
      { label: 'LinkedIn 2', url: 'https://lnkd.in/p/dZMQJsFB' },
    ],
  },
]
