/* ==========================================================================
   TAGS — como as etiquetas são agrupadas na janela "Buscar por tags"

   As etiquetas de cada recorte ficam no próprio recorte (campo `tags` em
   src/data/experiencias.js e src/data/formacoes.js). Este arquivo só diz a que GRUPO
   cada etiqueta pertence, para a janela de busca ficar organizada.

   - Etiqueta nova que não está em nenhum grupo? Funciona do mesmo jeito: ela aparece
     no grupo "Outras". Para organizá-la, acrescente o nome dela numa das listas abaixo.
   - A busca ignora maiúsculas, minúsculas e acentos ("saude" encontra "Saúde").
   - Os anos (2026, 2025…) entram sozinhos no grupo "Ano".
   ========================================================================== */

/** Grupos na ordem em que aparecem na janela; `tags` lista as etiquetas de cada grupo. */
export const TAG_GROUPS = [
  { id: 'categoria', label: 'Categoria', tags: ['UX/UI Design', 'Desenvolvimento', 'Diversos', 'Formações'] },
  {
    id: 'tipo',
    label: 'Tipo de experiência',
    tags: [
      'Evento', 'Congresso', 'Hackathon', 'Palestra', 'Oficina', 'Minicurso', 'Docência', 'Curso', 'Mentoria', 'Voluntário',
      'Reconhecimento', 'Artigo científico', 'E-book', 'Pós-graduação', 'Licenciatura',
    ],
  },
  {
    id: 'assunto',
    label: 'Assunto',
    tags: [
      'IA', 'IA generativa', 'Agentes de IA', 'Inteligência artificial', 'Prompt', 'Dados', 'Machine Learning', 'Feed-forward Neural Network',
      'Pesquisa científica', 'Saúde', 'SUS', 'Educação', 'Aprendizagem metacognitiva', 'Cognição', 'Tridimensão da aprendizagem',
      'Inovação', 'Mapa da Inovação Carioca', 'Setor público', 'Startups', 'Indústria criativa', 'Sustentabilidade', 'Ética',
      'Games', 'Game educativo', 'Game inteligente', 'Gamificação', 'Acessibilidade', 'WCAG',
      'Holograma', 'Comandos de voz', 'PWA', 'Mobile-first', 'Off-line', 'Responsivo', 'Livro interativo', 'RPG', 'Programação', 'Quiz', 'Aves',
      'Resolução de problemas', 'Metodologias', 'Chatbot', 'Computação criativa', 'Vibe coding', 'Experiências interativas', 'Código aberto',
      'Música', 'Vídeo', 'Fotografia', 'Arte', 'Animação', 'Impressão 3D', 'Escrita', 'Comunicação', 'Oratória',
      'Currículo', 'Carreira', 'Mulheres na tecnologia', 'Gestão', 'Gestão de projetos', 'Vendas', 'RH',
      'Informática', 'Computação', 'Sistemas de Informação', 'Análise de sistemas', 'TCC', 'Jornal universitário', 'Arquivo digital', 'Repositório digital',
    ],
  },
  {
    id: 'design',
    label: 'Design e UX',
    tags: [
      'Design System', 'Branding', 'Rebranding', 'Logo', 'Ilustração', 'Design gráfico', 'Tipografia', 'Psicologia da cor', 'Avatar',
      'Ícone inteligente', 'Desenho a mão', 'Protótipo analógico', 'Prototipação', 'UX Research', 'Entrevistas', 'Benchmarking',
      'Mapa de empatia', 'Mapa mental', 'Jornada do usuário', 'Usabilidade', 'Maturidade UX', 'Microinterações', 'Design interativo',
      'Duplo Diamante', 'Triplo diamante', 'Processos de design', 'Padronização', 'Estrutura de equipe', 'Profissões de UX/UI design',
      'Experiência da Marca (BX)', 'Experiência do Cliente (CX)', 'Front-end', 'Web design',
    ],
  },
  {
    id: 'ferramentas',
    label: 'Ferramentas',
    tags: [
      'Figma', 'Figma for VS Code', 'VS Code', 'GitHub Pages', 'HTML', 'HTML/CSS', 'CSS', 'SCSS', 'JavaScript', 'Three.js', 'Vite', 'GSAP', 'cannon-es',
      'Claude', 'ChatGPT', 'Canva', 'Gamma', 'Hedra', 'Udio', 'Flash', 'Visual Basic', 'Unity', 'Inkscape', 'CorelDraw', 'Photoshop', 'Illustrator',
      'Azure AI Foundry', 'Vosk', 'Silero VAD', 'ONNX Runtime Web', 'Google Earth', 'WebGPU', 'SD-Turbo', 'Gemini', 'Groq', 'Microsoft Learn', 'Streamlit', 'PyPDF', 'Python', 'TensorFlow', 'Keras', 'Pandas', 'NumPy', 'Scikit-learn', 'Colaboratory', 'Jupyter Notebook',
    ],
  },
  {
    id: 'organizacao',
    label: 'Organizações',
    tags: ['SMCT-Rio', 'Nasajon', 'UFRJ', 'PUC Minas', 'FEUC', 'FAETERJ', 'SBGames', 'Naves do Conhecimento', 'ANP', 'WoMakersCode', 'IFES', 'UniCarioca', 'DIO', 'Senac', 'EBAT'],
  },
]

/** Nome do grupo dos anos (as etiquetas só com 4 dígitos). */
export const YEAR_GROUP = { id: 'ano', label: 'Ano' }
/** Grupo das etiquetas que não estão em nenhuma lista acima. */
export const OTHER_GROUP = { id: 'outras', label: 'Outras' }
