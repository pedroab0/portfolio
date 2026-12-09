import type { CareerEntry } from '../../types/workspace.ts';

export const COREBIZ_CAREER: CareerEntry = {
  id: 'career/corebiz.log',
  commitSha: '4a8d3e21b7c90e4f2a6d81c5b3e907f4a2d1c836',
  productsShipped: 3,
  company: 'CoreBiz',
  role: { en: 'Front-End Developer Trainee', pt: 'Desenvolvedor Front-End Trainee' },
  period: { en: 'Oct 2021 – Apr 2022', pt: 'Out 2021 – Abr 2022' },
  startDateIso: '2021-10-01',
  location: { en: 'Remote', pt: 'Remoto' },
  badge: { en: 'Enterprise', pt: 'Enterprise' },
  summary: {
    en: 'Contributed to high-traffic enterprise e-commerce platforms for major brands, building responsive, accessible React interfaces and earning early autonomous ownership of a large client account management module.',
    pt: 'Contribuí em plataformas de e-commerce enterprise de alto tráfego para grandes marcas, construindo interfaces responsivas e acessíveis em React e assumindo com autonomia o módulo de contas de um grande cliente ainda como trainee.',
  },
  metrics: [
    {
      value: { en: 'High-traffic', pt: 'Alto tráfego' },
      label: { en: 'Enterprise e-commerce brands', pt: 'E-commerces de grandes marcas' },
      tone: 'cyan',
    },
    {
      value: { en: 'Account module', pt: 'Módulo de contas' },
      label: { en: 'Owned independently as trainee', pt: 'Conduzido com autonomia' },
      tone: 'green',
    },
    {
      value: { en: 'Clean & A11y', pt: 'Clean Code e A11y' },
      label: { en: 'Responsive, reusable React UI', pt: 'Componentes React reutilizáveis' },
      tone: 'purple',
    },
    {
      value: { en: 'Agile squads', pt: 'Times ágeis' },
      label: { en: 'Design, backend, and QA sync', pt: 'Integração com design, back e QA' },
      tone: 'orange',
    },
  ],
  deliverables: [
    {
      area: { en: 'E-commerce', pt: 'E-commerce' },
      title: {
        en: 'High-traffic storefronts for major enterprise brands',
        pt: 'E-commerces de alto tráfego para grandes marcas',
      },
      detail: {
        en: 'Developed production front-end features for large-scale e-commerce platforms using React, TypeScript, Gatsby, SASS, and TailwindCSS, delivering responsive layouts and solid customer experience.',
        pt: 'Desenvolvi funcionalidades em produção para plataformas de e-commerce de grande porte com React, TypeScript, Gatsby, SASS e TailwindCSS, com foco em responsividade e experiência de compra.',
      },
    },
    {
      area: { en: 'Ownership', pt: 'Autonomia' },
      title: {
        en: 'Autonomous ownership of the account management module',
        pt: 'Responsabilidade autônoma pelo módulo de contas',
      },
      detail: {
        en: 'Earned early trust from the engineering team while still a trainee, taking full responsibility for feature delivery and ongoing maintenance of the account management module for a major enterprise client.',
        pt: 'Conquistei confiança rápida do time ainda como trainee, assumindo de forma autônoma a entrega de features e a manutenção do módulo de gerenciamento de contas de um grande cliente enterprise.',
      },
    },
    {
      area: { en: 'UI Engineering', pt: 'Engenharia de UI' },
      title: {
        en: 'Scalable, accessible components with Clean Code',
        pt: 'Componentes escaláveis e acessíveis com Clean Code',
      },
      detail: {
        en: 'Built reusable React components applying Clean Code practices and modular design patterns to deliver accessible, maintainable interfaces aligned with dynamic business needs.',
        pt: 'Construí componentes reutilizáveis em React aplicando práticas de Clean Code e padrões modulares para entregar interfaces acessíveis, sustentáveis e alinhadas às demandas do negócio.',
      },
    },
    {
      area: { en: 'Collaboration', pt: 'Colaboração' },
      title: {
        en: 'Cross-functional Agile delivery with Design, Backend, and QA',
        pt: 'Entregas ágeis integradas com Design, Backend e QA',
      },
      detail: {
        en: 'Worked closely with designers, backend engineers, and QA analysts in Agile workflows to ship new features and UI/UX refinements that strengthened customer experience and supported revenue growth.',
        pt: 'Trabalhei próximo a designers, desenvolvedores backend e analistas de QA em rotinas ágeis para entregar novas funcionalidades e melhorias de UI/UX voltadas à experiência do cliente e crescimento de receita.',
      },
    },
  ],
  impact: {
    en: 'Demonstrated strong autonomy early in career by running an enterprise customer account module independently while elevating storefront accessibility, UX quality, and business conversion.',
    pt: 'Demonstrei autonomia desde o início da carreira ao conduzir de forma independente o módulo de contas de um grande e-commerce, contribuindo para melhor UI/UX, acessibilidade e crescimento do negócio.',
  },
  stack: [
    'JavaScript',
    'TypeScript',
    'React',
    'Gatsby',
    'GraphQL',
    'TailwindCSS',
    'SASS',
    'Git',
    'Clean Code',
    'Accessibility',
  ],
};
