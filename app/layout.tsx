import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Phirapat Sutthapanya | Thai & English Portfolio',
  description: 'A bilingual Thai-English portfolio website for personal branding, projects, skills, and contact information.',
  keywords: ['portfolio', 'thai portfolio', 'english portfolio', 'frontend developer', 'ui design'],
  openGraph: {
    title: 'Phirapat Sutthapanya | Thai & English Portfolio',
    description: 'A bilingual Thai-English portfolio website for personal branding, projects, skills, and contact information.',
    type: 'website',
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#F9F9F9" />
      </head>
      <body>{children}</body>
    </html>
  );
}