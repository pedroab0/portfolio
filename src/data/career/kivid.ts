import type { CareerEntry } from '../../types/workspace.ts';

export const KIVID_CAREER: CareerEntry = {
  id: 'career/kivid.log',
  commitSha: 'c4f2a1d8e39b4f102c9e7a6d51b3a098f12e4b01',
  productsShipped: 4,
  company: 'Kivid',
  role: { en: 'Front-End Developer', pt: 'Desenvolvedor Front-End' },
  period: { en: 'Mar 2024 – 2026', pt: 'Mar 2024 – 2026' },
  startDateIso: '2024-03-01',
  location: { en: 'Remote', pt: 'Remoto' },
  badge: { en: '4 core products', pt: '4 produtos centrais' },
  summary: {
    en: 'Led front-end development across 4 core web products (building 2 from scratch) in React, Next.js, and TypeScript, owning key architectural decisions, multi-tenant account isolation, RBAC security, and real-time Pix payments.',
    pt: 'Liderei o desenvolvimento front-end de 4 produtos centrais (iniciando 2 do zero) com React, Next.js e TypeScript, conduzindo decisões arquiteturais, isolamento multi-tenant, autenticação com RBAC e pagamentos Pix em tempo real.',
  },
  metrics: [
    {
      value: { en: '4 products', pt: '4 produtos' },
      label: { en: '2 built from scratch', pt: '2 iniciados do zero' },
      tone: 'cyan',
    },
    {
      value: { en: 'Multi-tenant', pt: 'Multi-tenant' },
      label: { en: 'Zero cross-account data leaks', pt: 'Troca de contas sem vazamento' },
      tone: 'green',
    },
    {
      value: { en: 'Real-time Pix', pt: 'Pix em tempo real' },
      label: { en: 'Instant Socket.IO confirmation', pt: 'Feedback instantâneo via Socket.IO' },
      tone: 'purple',
    },
    {
      value: { en: '100s of clients', pt: 'Centenas de clientes' },
      label: { en: 'Paying customers onboarded', pt: 'Clientes pagantes em produção' },
      tone: 'orange',
    },
  ],
  deliverables: [
    {
      area: { en: 'Architecture', pt: 'Arquitetura' },
      title: {
        en: 'Front-end leadership across 4 core products',
        pt: 'Liderança front-end em 4 produtos centrais',
      },
      detail: {
        en: 'Owned most technical and architectural front-end decisions for over a year across 4 React, Next.js, and TypeScript products, taking 2 applications from initial setup to production.',
        pt: 'Conduzi a maior parte das decisões técnicas e arquiteturais por mais de um ano em 4 produtos com React, Next.js e TypeScript, estruturando e levando 2 aplicações do zero até produção.',
      },
    },
    {
      area: { en: 'Multi-tenant', pt: 'Multi-tenant' },
      title: {
        en: 'Leak-free company switching with SWR',
        pt: 'Alternância segura entre empresas com SWR',
      },
      detail: {
        en: 'Designed and refactored a multi-tenant account layer using custom SWR patterns, React helpers, and strict data-isolation strategies so users switch across company accounts without mixing or exposing cached state.',
        pt: 'Projetei e refatorei um sistema multi-tenant com padrões SWR, helpers em React e estratégias de isolamento de dados, permitindo alternar entre múltiplas empresas sem misturar ou expor informações.',
      },
    },
    {
      area: { en: 'Auth & RBAC', pt: 'Auth e RBAC' },
      title: {
        en: 'Role-based access control across server and UI',
        pt: 'Autenticação e controle de acesso baseado em perfis',
      },
      detail: {
        en: 'Built session management and role-based permissions combining NextAuth, Next.js middleware, server-side guards, and UI-level gating to ensure every feature matches user permissions.',
        pt: 'Implementei gestão de sessão e RBAC combinando NextAuth, middlewares do Next.js, validações server-side e controle de permissões na interface para restringir cada funcionalidade ao perfil correto.',
      },
    },
    {
      area: { en: 'Payments & Monitoring', pt: 'Pagamentos e Monitoramento' },
      title: {
        en: 'Real-time Pix checkout and Sentry error tracking',
        pt: 'Pagamentos Pix em tempo real e rastreamento com Sentry',
      },
      detail: {
        en: 'Integrated real-time Pix payment confirmations over Socket.IO for instant transaction feedback and checkout reliability, paired with Sentry instrumentation for fast identification and resolution of production issues.',
        pt: 'Integrei pagamentos Pix em tempo real com Socket.IO para feedback instantâneo e maior confiabilidade nas transações, aliado ao monitoramento de erros com Sentry para acelerar diagnósticos e correções em produção.',
      },
    },
  ],
  impact: {
    en: 'Supported company growth directly by enabling new commercial deals and scaling reliable onboarding for hundreds of paying customers through robust, scalable front-end solutions.',
    pt: 'Contribuí diretamente para o crescimento da empresa, apoiando o fechamento de novos contratos e o onboarding confiável de centenas de clientes pagantes com soluções front-end robustas e escaláveis.',
  },
  stack: [
    'Next.js',
    'JavaScript',
    'TypeScript',
    'React',
    'React Native',
    'TailwindCSS',
    'SASS',
    'SWR',
    'React Hook Form',
    'Vite',
    'Storybook',
    'Figma',
    'Vitest',
    'Jest',
    'Socket.IO',
    'Sentry',
    'NextAuth',
    'Vercel',
  ],
};
