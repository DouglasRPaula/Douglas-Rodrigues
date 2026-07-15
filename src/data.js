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
    'Estudante de Ciência da Computação com 5 anos de experiência no setor de tecnologia, atuando como Desenvolvedor Full Stack. Sólido domínio em desenvolvimento back-end e front-end, com vivência prática em Java, JavaScript. Conhecimento na criação e manutenção de aplicações web escaláveis utilizando frameworks e bibliotecas como React, Express e Ext JS. Possuo forte vivência em modelagem e estruturação de bancos de dados relacionais e não-relacionais, com ênfase em PostgreSQL, e MongoDB, além de arquitetura de integrações automatizadas via N8N. Habituado a atuar em ambientes ágeis, focando em boas práticas.',
  education: [
    { title: 'Ciência da Computação', meta: 'Descomplica — Previsão: 2027' },
    { title: 'Inglês Intermediário', meta: 'Nível C1' },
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
      'Desenvolvimento e manutenção de aplicações web utilizando Java, JavaScript, PostgresSQL, com foco na construção de interfaces em Ext JS. Atuação direta no desenvolvimento de módulos críticos do sistema. Manipulação, modelagem de dados em PostgreSQL e criação de integrações de sistemas automatizadas utilizando N8N.Implementação de regras de negócio complexas no back-end, como fluxos de aprovação de níveis hierárquicos e lógicas de remoção que garantem a preservação do histórico de dados da aplicação.',
    tags: ['Ext JS', 'PostgreSQL', 'SQL', 'N8N', 'JavaScript', 'Java'],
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
      'Atuação como Desenvolvedor Full Stack utilizando a stack MERN (MongoDB, Express, React e Node.js). Contribuição direta com a entrega de mais de 200 Pull Requests, garantindo a qualidade do código em um ambiente dedesenvolvimento ágil. Participação ativa em ritos como sprint planning, planning poker e code review.Responsável paralelo pelo atendimento ao cliente e triagem técnica avançada de solicitações (N1/N2/N3)',
    tags: ['MongoDB', 'Express', 'React', 'Node.js', 'JavaScript', 'Git', 'GitHub'],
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
  { id: 'snake', label: 'Snake', available: true },
  { id: 'memory', label: 'Memória', available: true },
  { id: 'minesweeper', label: 'Campo Minado', available: true },
  { id: 'solitaire', label: 'Paciência', available: false },
]
