import type { CourseCertificate } from '@/types/workspace';

/**
 * Verified non-Credly certificates imported from sources/linkedin/Certifications.csv.
 * Credly badges (IBM Docker Essentials, Microsoft MTA HTML & CSS, etc.) are
 * loaded automatically from Credly and excluded here to avoid duplicates.
 */
export const LINKEDIN_CERTIFICATES: CourseCertificate[] = [
  {
    id: 'rocketseat-redux-zustand',
    name: { en: 'Redux + Zustand', pt: 'Redux + Zustand' },
    authority: 'Rocketseat',
    date: { en: 'Jun 2025', pt: 'Jun 2025' },
    url: 'https://app.rocketseat.com.br/certificates/047509c3-b578-4e11-be79-d13ce30fcbd1',
  },
  {
    id: 'rocketseat-nlw-expert-rn',
    name: { en: 'NLW Expert: React Native Track', pt: 'NLW Expert: Trilha de React Native' },
    authority: 'Rocketseat',
    date: { en: 'Feb 2024', pt: 'Fev 2024' },
    url: 'https://app.rocketseat.com.br/certificates/3bc7a1d6-d9da-45aa-9bd5-1eccb7097444',
  },
  {
    id: 'rocketseat-nlw-ia',
    name: { en: 'NLW IA', pt: 'NLW IA' },
    authority: 'Rocketseat',
    date: { en: 'Sep 2023', pt: 'Set 2023' },
    url: 'https://app.rocketseat.com.br/certificates/0694c048-8a1b-479b-8306-720f430d0084',
  },
  {
    id: 'rocketseat-figma-devs',
    name: { en: 'Figma for Developers', pt: 'Figma para Devs' },
    authority: 'Rocketseat',
    date: { en: 'Jul 2023', pt: 'Jul 2023' },
    url: 'https://app.rocketseat.com.br/certificates/a82163ea-c40d-4119-a596-9e2cef328846',
  },
  {
    id: 'alura-react-testing',
    name: {
      en: 'ReactJS: Testing with Jest and Testing Library',
      pt: 'ReactJS: Crie testes com Jest e Testing Library',
    },
    authority: 'Alura',
    date: { en: 'Apr 2023', pt: 'Abr 2023' },
    url: 'https://cursos.alura.com.br/certificate/bae34e53-2c9d-4233-9ed8-78fbc634c4aa',
  },
  {
    id: 'corebiz-gobeyond-3',
    name: {
      en: 'GoBeyond 3rd Edition: Practical Front-End',
      pt: 'GoBeyond 3ª Edição: Front-end na Prática',
    },
    authority: 'CoreBiz',
    date: { en: 'Sep 2021', pt: 'Set 2021' },
    url: 'https://drive.google.com/file/d/11K-3hhUHqcFIEkV9Vlit2wxCpw8lfwic/view?usp=sharing',
  },
  {
    id: 'gama-hiring-coders-2',
    name: {
      en: 'Hiring Coders Bootcamp: Phase 2',
      pt: 'Programa de Treinamento Hiring Coders: Fase 2',
    },
    authority: 'Gama Academy',
    date: { en: 'Sep 2021', pt: 'Set 2021' },
    url: 'https://drive.google.com/file/d/1sSfb1IRrdTFsxEBXLlpFF24SKxvupKha/view?usp=sharing',
  },
  {
    id: 'gama-hiring-coders-1',
    name: {
      en: 'Hiring Coders Bootcamp',
      pt: 'Programa de Treinamento Hiring Coders',
    },
    authority: 'Gama Academy',
    date: { en: 'Aug 2021', pt: 'Ago 2021' },
    url: 'https://drive.google.com/file/d/1jwm4jjCDP3RPvVDuVHB6PZckllihH1_c/view?usp=sharing',
  },
];
