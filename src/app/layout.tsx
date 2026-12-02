import type { Metadata, Viewport } from 'next';
import { Analytics } from '@vercel/analytics/next';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://aditya-moitra-portfolio.vercel.app'),
  title: 'ADITYA MOITRA — Digital Creator & Developer',
  description: 'Aditya Moitra. Digital Creator. Developer. Technology Enthusiast. BCA graduate with practical experience in web development, IT operations, and digital marketing.',
  keywords: [
    'Aditya Moitra',
    'Digital Creator',
    'Web Developer',
    'Technology Enthusiast',
    'BCA Graduate',
    'React',
    'Next.js',
    'Tailwind CSS',
    'Portfolio 2026'
  ],
  authors: [{ name: 'Aditya Moitra', url: 'https://linkedin.com/in/aditya-moitra-143a28338' }],
  creator: 'Aditya Moitra',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://aditya-moitra-portfolio.vercel.app',
    title: 'ADITYA MOITRA — Portfolio',
    description: 'Digital Creator. Developer. Technology Enthusiast.',
    siteName: 'Aditya Moitra Portfolio',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ADITYA MOITRA — Portfolio',
    description: 'Digital Creator. Developer. Technology Enthusiast.',
  },
  icons: {
    icon: [
      { url: '/icon.svg', type: 'image/svg+xml' },
      { url: '/favicon.ico', sizes: '32x32' },
    ],
  },
};

export const viewport: Viewport = {
  themeColor: '#080809',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Anton&family=IBM+Plex+Mono:wght@400;500;600;700&family=Instrument+Serif:ital@0;1&family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-background text-bone antialiased selection:bg-red-primary selection:text-bone min-h-screen">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
