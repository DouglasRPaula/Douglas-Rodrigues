// Static imports so Vite resolves these to hashed, base-aware URLs at build
// time — string paths like "/foto.jpg" break once deployed under a
// sub-path (e.g. GitHub Pages' /Douglas-Rodrigues/ base).
import resumeUrl from './assets/douglas-rodrigues.pdf'
import photoUrl from './assets/foto.jpg'

export const profile = {
  name: 'Douglas Rodrigues',
  title: 'Desenvolvedor Web',
  email: 'douglasrodriguesdepaula@hotmail.com',
  phone: '(31) 98243-5169',
  whatsapp: 'https://wa.me/5531982435169',
  location: 'Belo Horizonte, MG',
  linkedin: 'https://linkedin.com/in/douglasrp/',
  linkedinLabel: 'linkedin.com/in/douglasrp',
  resumeUrl,
  photoUrl,
  summary:
    '5 anos de experiência no setor de tecnologia. Domínio em back-end e front-end com Java, JavaScript e ecossistema Node.js. Especialista na criação de aplicações web escaláveis. Vivência prática na estruturação de bancos de dados relacionais e não-relacionais, além de integrações automatizadas.',
  education: [
    { title: 'Ciência da Computação', meta: 'Descomplica — Previsão: 2027' },
    { title: 'Inglês Avançado', meta: 'Nível C1' },
  ],
}

export const skills = [
  { name: 'JavaScript', icon: 'Braces' },
  { name: 'React', icon: 'Atom' },
  { name: 'Node.js', icon: 'Server' },
  { name: 'Three.js', icon: 'Box' },
  { name: 'GraphQL', icon: 'Waypoints' },
  { name: 'Java', icon: 'Coffee' },
  { name: 'Ext JS', icon: 'LayoutGrid' },
  { name: 'MongoDB', icon: 'Leaf' },
  { name: 'PostgreSQL', icon: 'Database' },
  { name: 'SQL', icon: 'Table2' },
  { name: 'Git', icon: 'GitBranch' },
  { name: 'GitHub', icon: 'FolderGit2' },
]

export const experience = [
  {
    period: '2025 — Presente',
    role: 'Desenvolvedor Web Júnior',
    org: 'AvSystemGeo',
    type: 'work',
    description:
      'Construção de interfaces em Ext JS, modelagem complexa no PostgreSQL, lógicas de remoção com preservação de histórico em auditoria e fluxos de aprovação.',
    tags: ['Ext JS', 'PostgreSQL', 'SQL'],
  },
  {
    period: '2024 — 2025',
    role: 'Analista de Suporte Júnior (N1/N2/N3)',
    org: 'Agidesk',
    type: 'work',
    description:
      'Resolução de problemas de alta complexidade e participação ativa em ritos ágeis.',
    tags: ['Suporte N1-N3', 'Ágil'],
  },
  {
    period: '2022 — 2024',
    role: 'Desenvolvedor Full Stack / Suporte',
    org: 'Simplelab Tech',
    type: 'work',
    description:
      'Atuação com a stack MERN, entregando mais de 200 Pull Requests com foco em clean code.',
    tags: ['MongoDB', 'Express', 'React', 'Node.js'],
  },
  {
    period: 'Projeto Prático',
    role: 'Maurício Caçambas',
    org: 'Projeto independente',
    type: 'project',
    description:
      'Desenvolvimento completo e lançamento de site comercial, englobando desde o design e layout até a configuração de infraestrutura (DNS e servidor de e-mails SMTP).',
    tags: ['Design', 'DNS', 'SMTP'],
  },
]

export const arcadeGames = [
  { id: 'snake', label: 'Cobrinha', available: true },
  { id: 'memory', label: 'Memória', available: true },
  { id: 'minesweeper', label: 'Campo Minado', available: true },
  { id: 'solitaire', label: 'Paciência', available: false },
]
