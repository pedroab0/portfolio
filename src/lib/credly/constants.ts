import type { CredlyBadge } from './types.ts';

/** Public Credly handle whose accepted badges are fetched for the Education view. */
export const CREDLY_USERNAME = 'pedroab0';

/** Public Credly profile URL linked from the Education tab. */
export const CREDLY_PROFILE_URL = `https://www.credly.com/users/${CREDLY_USERNAME}/badges/credly`;

/** Credly JSON feed endpoint returning up to 50 public badges. */
export const CREDLY_BADGES_ENDPOINT = `https://www.credly.com/users/${CREDLY_USERNAME}/badges.json?page=1&page_size=50`;

/** Next.js ISR cache revalidation interval for Credly requests (24 hours). */
export const CREDLY_REVALIDATE_SECONDS = 86400;

/** Upper bound in milliseconds before aborting an unresponsive Credly request. */
export const CREDLY_FETCH_TIMEOUT_MS = 8000;

/** Static snapshot used when the live Credly endpoint is unavailable or empty. */
export const FALLBACK_CREDLY_BADGES: CredlyBadge[] = [
  {
    id: '53050dfe-b39d-4a69-a1c2-a3790f4f1f1e',
    name: 'Docker Essentials: A Developer Introduction',
    issuer: 'IBM',
    issuedAt: '2025-05-25',
    imageUrl: 'https://images.credly.com/images/b0c5445a-72a2-46ce-a599-96147e210efb/blob',
    publicUrl: 'https://www.credly.com/badges/53050dfe-b39d-4a69-a1c2-a3790f4f1f1e/public_url',
    description:
      'Docker containers, Docker Hub, Dockerfile best practices, and container orchestration fundamentals.',
    skills: ['Cloud', 'Containers', 'Docker'],
  },
  {
    id: 'deab2a39-b9ec-4800-b734-19cf1ab9b5f6',
    name: 'Python for Data Science',
    issuer: 'IBM',
    issuedAt: '2019-11-27',
    imageUrl: 'https://images.credly.com/images/b40db465-587f-45eb-a854-af8630a630e7/blob',
    publicUrl: 'https://www.credly.com/badges/deab2a39-b9ec-4800-b734-19cf1ab9b5f6/public_url',
    description:
      'Writing Python scripts and performing hands-on data analysis using Jupyter lab environments.',
    skills: ['Data Science', 'Pandas', 'Python'],
  },
  {
    id: '07562622-cb06-4ae3-8d93-d79e1045984a',
    name: 'Big Data Foundations - Level 1',
    issuer: 'IBM',
    issuedAt: '2019-11-01',
    imageUrl: 'https://images.credly.com/images/73055bb1-016d-4aaf-8d03-77904eeedf92/blob',
    publicUrl: 'https://www.credly.com/badges/07562622-cb06-4ae3-8d93-d79e1045984a/public_url',
    description:
      'Core Big Data architecture concepts, data integration, and distributed processing foundations.',
    skills: ['Big Data', 'Hadoop'],
  },
  {
    id: '7db0e4f0-1548-4faa-ba2e-60ac35ffeb70',
    name: 'MTA: Introduction to Programming Using HTML and CSS - Certified 2019',
    issuer: 'Microsoft',
    issuedAt: '2019-10-10',
    imageUrl:
      'https://images.credly.com/images/9bc1696c-a565-4faf-8e06-3e24d62a00c5/MTA-Introduction-to-Programming-using-HTML-and-CSS-2019.png',
    publicUrl: 'https://www.credly.com/badges/7db0e4f0-1548-4faa-ba2e-60ac35ffeb70/public_url',
    description:
      'Validated fundamentals of semantic HTML5 document structure, styling, and maintainable CSS.',
    skills: ['CSS', 'HTML', 'HTML5'],
  },
];
