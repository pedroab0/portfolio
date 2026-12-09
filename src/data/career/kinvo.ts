import type { CareerEntry } from '../../types/workspace.ts';

export const KINVO_CAREER: CareerEntry = {
  id: 'career/kinvo.log',
  commitSha: '9b1e7c04d2a6f83b1e5c4a7d902f6b81c3e2a719',
  productsShipped: 1,
  company: 'Kinvo',
  role: { en: 'Software Developer II (Mid Level)', pt: 'Desenvolvedor de Software II (Pleno)' },
  period: { en: 'Apr 2022 – Jun 2023', pt: 'Abr 2022 – Jun 2023' },
  startDateIso: '2022-04-01',
  location: { en: 'Remote', pt: 'Remoto' },
  badge: { en: '1M+ users', pt: '1M+ usuários' },
  summary: {
    en: "Developed and maintained core web features for Brazil's largest investment portfolio consolidator and tracker (1M+ users), shipping high-adoption investor tools, a modular 14-asset registration flow, and reusable charting architecture.",
    pt: 'Atuei no desenvolvimento e manutenção web do maior consolidador e gestor de carteiras de investimentos do Brasil (1M+ usuários), entregando funcionalidades de alta adoção, cadastro modular para 14 tipos de ativos e arquitetura reutilizável de gráficos.',
  },
  metrics: [
    {
      value: { en: '1M+ users', pt: '1M+ usuários' },
      label: { en: "Brazil's largest portfolio consolidator", pt: 'Maior consolidador de carteiras do Brasil' },
      tone: 'cyan',
    },
    {
      value: { en: '1,000s of goals', pt: 'Milhares de metas' },
      label: { en: 'Created in the first weeks', pt: 'Criadas nas primeiras semanas' },
      tone: 'green',
    },
    {
      value: { en: '14 asset types', pt: '14 tipos de ativos' },
      label: { en: 'Chain of Responsibility flow', pt: 'Fluxo com Chain of Responsibility' },
      tone: 'purple',
    },
    {
      value: { en: 'ECharts wrapper', pt: 'Wrapper ECharts' },
      label: { en: 'Adopted after library benchmark', pt: 'Adotado após benchmark técnico' },
      tone: 'orange',
    },
  ],
  deliverables: [
    {
      area: { en: 'Portfolio Goals', pt: 'Metas de Portfólio' },
      title: {
        en: 'Portfolio goals with Highcharts, modals, and REST APIs',
        pt: 'Metas de portfólio com Highcharts, modais e APIs REST',
      },
      detail: {
        en: 'Designed and built the portfolio goals feature end-to-end on the web, combining REST API integrations, interactive React modals, and Highcharts visualizations that reached thousands of goals created in the first weeks.',
        pt: 'Projetei e implementei o recurso de metas de portfólio integrando APIs REST, modais interativos em React e gráficos em Highcharts, alcançando rápida adoção com milhares de metas criadas nas primeiras semanas.',
      },
    },
    {
      area: { en: 'Design Patterns', pt: 'Padrões de Projeto' },
      title: {
        en: 'Manual asset registration with Chain of Responsibility',
        pt: 'Redesenho do cadastro de ativos com Chain of Responsibility',
      },
      detail: {
        en: 'Led the redesign of manual asset registration using the Chain of Responsibility pattern and a scalable sidebar built with reusable React components, cleanly supporting 14 distinct investment asset types.',
        pt: 'Liderei o redesenho completo do fluxo manual de registro de ativos aplicando Chain of Responsibility e uma sidebar escalável com componentes React reutilizáveis, suportando 14 tipos de ativos com fácil manutenção.',
      },
    },
    {
      area: { en: 'Data Visualization', pt: 'Visualização de Dados' },
      title: {
        en: 'Charting library benchmark and reusable ECharts wrapper',
        pt: 'Benchmark de bibliotecas de gráficos e wrapper ECharts',
      },
      detail: {
        en: 'Conducted a detailed technical benchmark across charting libraries that drove the adoption of ECharts, then created an internal React wrapper for consistent integration across the codebase.',
        pt: 'Conduzi análise comparativa e benchmark técnico de bibliotecas de gráficos que levou à adoção do ECharts, criando um wrapper interno reutilizável em React para padronizar o uso em toda a equipe.',
      },
    },
    {
      area: { en: 'Architecture & Leadership', pt: 'Arquitetura e Liderança' },
      title: {
        en: 'Architectural reviews, mobile support, and Tech Lead coverage',
        pt: 'Decisões arquiteturais, apoio ao mobile e liderança temporária',
      },
      detail: {
        en: 'Participated actively in architectural decisions, code reviews, and Agile ceremonies, collaborated closely with the mobile front-end team when needed, and stepped in to lead key initiatives during Tech Lead absences.',
        pt: 'Participei ativamente de decisões arquiteturais, revisões de código e cerimônias ágeis, colaborei com o time front-end mobile quando necessário e assumi iniciativas estratégicas na ausência do Tech Lead.',
      },
    },
  ],
  impact: {
    en: 'Shipped high-adoption investor workflows at 1M+ user scale while raising code quality, maintainability, and team velocity through reusable visualization tooling and reliable technical leadership.',
    pt: 'Entreguei fluxos de alta adoção em escala de mais de 1 milhão de investidores, elevando qualidade de código, manutenibilidade e padronização técnica com tooling reutilizável e liderança confiável.',
  },
  stack: [
    'JavaScript',
    'TypeScript',
    'React',
    'styled-components',
    'React Hook Form',
    'Git',
    'REST APIs',
    'ECharts',
    'Highcharts',
    'Chain of Responsibility',
  ],
};
