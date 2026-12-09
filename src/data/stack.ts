export const STACK_CATEGORIES = [
  {
    key: 'core',
    label: { en: 'Core', pt: 'Core' },
    items: [
      'TypeScript',
      'JavaScript',
      'React',
      'Next.js',
      'React Native',
      'React Router',
      'Vite',
      'Gatsby',
      'Node.js',
      'HTML5 / CSS3',
    ],
  },
  {
    key: 'state',
    label: { en: 'State, Forms & Realtime', pt: 'Estado, Formulários e Tempo Real' },
    items: [
      'SWR',
      'TanStack Query',
      'Zustand',
      'Redux / Thunk',
      'React Hook Form',
      'Zod',
      'GraphQL',
      'URQL',
      'Socket.IO',
    ],
  },
  {
    key: 'ui',
    label: { en: 'UI & Styling', pt: 'UI e Estilização' },
    items: ['TailwindCSS', 'SASS / SCSS', 'styled-components', 'Material UI', 'Storybook', 'Figma'],
  },
  {
    key: 'quality',
    label: { en: 'Auth, Quality & Ops', pt: 'Auth, Qualidade e Ops' },
    items: [
      'NextAuth.js',
      'Vitest',
      'Jest',
      'React Testing Library',
      'Cypress',
      'Sentry',
      'Docker & Swarm',
      'Git',
      'AWS',
      'GitHub Actions',
      'Vercel',
      'Hygraph',
    ],
  },
] as const;

export const TOTAL_STACK_TOOLS = STACK_CATEGORIES.reduce(
  (sum, category) => sum + category.items.length,
  0
);
