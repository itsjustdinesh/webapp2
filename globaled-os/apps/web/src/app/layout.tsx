import type { Metadata, Viewport } from 'next';
import { Inter } from 'next/font/google';
import '../styles/globals.css';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
  weight: ['300', '400', '500', '600', '700'],
});

export const metadata: Metadata = {
  title: {
    default: 'GlobalEd OS | Intelligent Study Abroad Platform',
    template: '%s | GlobalEd OS',
  },
  description: 'Your study abroad journey, intelligent. AI-powered guidance from dream to graduation. 90%+ visa success rate. Trusted by 10,000+ students.',
  keywords: ['study abroad', 'Germany', 'Masters', 'visa', 'university', 'AI', 'admissions', 'scholarships'],
  authors: [{ name: 'GlobalEd OS' }],
  creator: 'GlobalEd OS',
  publisher: 'GlobalEd OS',
  robots: 'index, follow',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://globaled.os',
    title: 'GlobalEd OS | Intelligent Study Abroad Platform',
    description: 'Your study abroad journey, intelligent. AI-powered guidance from dream to graduation.',
    siteName: 'GlobalEd OS',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'GlobalEd OS',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'GlobalEd OS | Intelligent Study Abroad Platform',
    description: 'Your study abroad journey, intelligent. AI-powered guidance from dream to graduation.',
    images: ['/og-image.png'],
  },
  icons: {
    icon: '/favicon.ico',
    shortcut: '/favicon-16x16.png',
    apple: '/apple-touch-icon.png',
  },
  manifest: '/site.webmanifest',
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#0f172a' },
  ],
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
    <html lang="en" className={`${inter.variable} antialiased`} suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="min-h-screen bg-white dark:bg-neutral-950 text-neutral-900 dark:text-neutral-50">
        {children}
      </body>
    </html>
  );
}
