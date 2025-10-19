import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';

import '@workspace/ui/globals.css';
import { Providers } from '@/components/providers';
import { GlobalNav } from '@/components/shared/layout/GlobalNav';

import { OpendModals } from '@repo/modal';

export const metadata: Metadata = {
  metadataBase: new URL('https://yourportfolio.com'),
  title: {
    default: '개발 포트폴리오',
    template: '%s | 개발 포트폴리오',
  },
  description:
    '프론트엔드 개발자의 포트폴리오 사이트입니다. Next.js, React, TypeScript를 활용한 프로젝트들을 소개합니다.',
  keywords: [
    '포트폴리오',
    '개발자',
    'Frontend',
    'React',
    'Next.js',
    'TypeScript',
    'Turborepo',
  ],
  authors: [{ name: 'Your Name' }],
  creator: 'Your Name',
  openGraph: {
    type: 'website',
    locale: 'ko_KR',
    url: 'https://yourportfolio.com',
    title: '개발 포트폴리오',
    description: '프론트엔드 개발자의 포트폴리오 사이트입니다',
    siteName: '개발 포트폴리오',
  },
  twitter: {
    card: 'summary_large_image',
    title: '개발 포트폴리오',
    description: '프론트엔드 개발자의 포트폴리오 사이트입니다',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

const fontSans = Geist({
  subsets: ['latin'],
  variable: '--font-sans',
});

const fontMono = Geist_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" suppressHydrationWarning>
      <body
        className={`${fontSans.variable} ${fontMono.variable} font-sans antialiased `}>
        <Providers>
          <GlobalNav />
          {children}
          <OpendModals />
        </Providers>
      </body>
    </html>
  );
}
