import type { Metadata } from 'next';
import localFont from 'next/font/local';
import './globals.scss';
import Loader from '@/components/Loader';
import { site } from '@/data/site';

const display = localFont({ src: '../fonts/space-grotesk.woff2', variable: '--f-display', display: 'swap', weight: '300 700' });
const body = localFont({ src: '../fonts/inter.woff2', variable: '--f-body', display: 'swap', weight: '100 900' });
const mono = localFont({ src: '../fonts/plex-mono.woff2', variable: '--f-mono', display: 'swap', weight: '400' });

export const metadata: Metadata = {
  metadataBase: new URL(site.url), title: site.title, description: site.description, keywords: site.keywords,
  alternates: { canonical: '/' },
  openGraph: { title: site.title, description: site.description, url: '/', type: 'website', images: ['/images/hero.jpg'] },
  twitter: { card: 'summary_large_image', title: site.title, description: site.description, images: ['/images/hero.jpg'] },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'Person', name: site.name, url: site.url, email: site.email, jobTitle: 'Full-Stack Developer & AI Engineer', image: site.url + '/images/hero.jpg',
      alumniOf: 'Indian Institute of Information Technology, Sonepat', sameAs: [site.github, site.linkedin],
      knowsAbout: ['Full-stack development', 'MERN stack', 'TypeScript', 'Next.js', 'Backend engineering', 'Generative AI', 'Retrieval-Augmented Generation', 'Agentic AI'] },
    { '@type': 'WebSite', name: site.title, url: site.url },
    { '@type': 'ProfilePage', name: site.title, url: site.url, mainEntity: { '@type': 'Person', name: site.name } },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${display.variable} ${body.variable} ${mono.variable}`}>
      <body>
        <script dangerouslySetInnerHTML={{ __html: "try{var d=document.documentElement;if(sessionStorage.getItem('intro'))d.classList.add('seen');else{sessionStorage.setItem('intro','1');d.classList.add('intro')}}catch(e){document.documentElement.classList.add('intro')}" }} />
        <Loader />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        {children}
      </body>
    </html>
  );
}
