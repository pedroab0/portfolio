import type { Metadata, Viewport } from 'next';
import { IBM_Plex_Sans, JetBrains_Mono } from 'next/font/google';
import { Analytics } from '@vercel/analytics/next';
import { SpeedInsights } from '@vercel/speed-insights/next';
import { PROFILE } from '@/data/profile';
import './globals.css';

const ibmPlexSans = IBM_Plex_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-ibm-plex-sans',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
});

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://pedroab0.dev';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: 'Pedro Barbosa (pedroab0) | Breu Portfolio',
  description:
    'Interactive developer workspace and project hub for Pedro de Almeida Barbosa: Front-End Engineer building React, Next.js, TypeScript apps, reusable component libraries, and developer tools.',
  authors: [{ name: 'Pedro de Almeida Barbosa', url: 'https://github.com/pedroab0' }],
  alternates: { canonical: '/' },
  openGraph: {
    title: 'Pedro Barbosa | Breu Portfolio',
    description:
      'Front-End Engineer specializing in React, Next.js, and TypeScript. Creator of Breu theme, swr-catalyst, @pedroab0/skills, and cnpj-vo.',
    type: 'website',
    url: '/',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Pedro Barbosa | Breu Portfolio',
    description:
      'Front-End Engineer specializing in React, Next.js, and TypeScript. Creator of Breu, swr-catalyst, @pedroab0/skills, and cnpj-vo.',
  },
};

export const viewport: Viewport = {
  themeColor: '#000000',
  width: 'device-width',
  initialScale: 1,
};

const PERSON_JSON_LD = JSON.stringify({
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: PROFILE.name,
  alternateName: PROFILE.handle,
  url: SITE_URL,
  jobTitle: PROFILE.role.en,
  sameAs: [PROFILE.githubUrl, PROFILE.linkedinUrl],
  knowsAbout: [...PROFILE.stackSummary, 'SWR', 'Accessibility', 'Clean Architecture'],
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Maceió',
    addressRegion: 'AL',
    addressCountry: 'BR',
  },
  alumniOf: {
    '@type': 'CollegeOrUniversity',
    name: PROFILE.education.school,
  },
}).replace(/</g, '\\u003c');

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${ibmPlexSans.variable} ${jetbrainsMono.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: PERSON_JSON_LD }}
        />
        {children}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
