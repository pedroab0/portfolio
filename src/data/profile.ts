import type { Lang } from '@/types/workspace';

/**
 * Resume PDF URLs served statically from `/public/cv/`.
 * Replace the files in `/public/cv/` whenever updated PDFs are ready.
 */
export const CV_CONFIG: Record<Lang, string> = {
  en: '/cv/PedroBarbosaResume.pdf',
  pt: '/cv/PedroBarbosaCurriculo.pdf',
};

export const PROFILE = {
  name: 'Pedro de Almeida Barbosa',
  handle: 'pedroab0',
  email: 'p.brbsa@gmail.com',
  githubUrl: 'https://github.com/pedroab0',
  linkedinUrl: 'https://www.linkedin.com/in/pedroab0',
  location: {
    en: 'Maceió, Alagoas, Brazil (Remote)',
    pt: 'Maceió, Alagoas, Brasil (Remoto)',
  },
  locationShort: 'Maceió-BR',
  role: {
    en: 'Front-End Engineer',
    pt: 'Engenheiro Front-End',
  },
  stackSummary: ['React', 'Next.js', 'TypeScript', 'TailwindCSS'],
  availability: {
    en: 'Open to opportunities',
    pt: 'Disponível para oportunidades',
  },
  bio: {
    en: 'I build scalable web products and open-source developer tools, from high-traffic enterprise e-commerce and a 1M+ user investment portfolio consolidator to multi-tenant SaaS with RBAC and real-time Pix payments. Focused on clean architecture, state management, reusable components, and fast, accessible interfaces.',
    pt: 'Construo produtos web escaláveis e ferramentas open source, passando por e-commerces enterprise de alto tráfego, o maior consolidador de carteiras de investimentos do Brasil (1M+ usuários) e SaaS multi-tenant com RBAC e Pix em tempo real. Foco em arquitetura limpa, gerenciamento de estado, componentes reutilizáveis e interfaces rápidas e acessíveis.',
  },
  education: {
    degree: {
      en: 'Technologist Degree in Systems Analysis and Development',
      pt: 'CST em Análise e Desenvolvimento de Sistemas',
    },
    school: 'Faculdade Pitágoras',
    period: {
      en: 'Feb 2018 – Jun 2020',
      pt: 'Fev 2018 – Jun 2020',
    },
  },
} as const;
