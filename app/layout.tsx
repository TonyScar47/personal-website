import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import Bar from '@/components/Bar';
import Footer from '@/components/Footer';
import { site } from '@/lib/data';
import './globals.css';

const atkinson = localFont({
  src: './fonts/atkinson-next.woff2',
  weight: '200 800',
  variable: '--font-text',
  display: 'swap',
});

const jetbrainsMono = localFont({
  src: './fonts/jetbrains-mono.woff2',
  weight: '100 800',
  variable: '--font-mono',
  display: 'swap',
  adjustFontFallback: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} (${site.handle})`,
    template: `%s | ${site.name}`,
  },
  description:
    'Antonio Scarano, Computer Science & Automation Engineering student in Bari and CyberChallenge.IT 2026 national finalist. Writeups, projects and certificates.',
  alternates: { canonical: './' },
  icons: { icon: '/favicon.svg' },
  openGraph: {
    type: 'website',
    url: './',
    siteName: site.name,
    images: [{ url: '/og.png', width: 1200, height: 630, alt: 'Antonio Scarano, TonyScar47' }],
  },
  twitter: { card: 'summary_large_image' },
};

export const viewport: Viewport = {
  themeColor: '#1e1e2e',
  colorScheme: 'dark',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${atkinson.variable} ${jetbrainsMono.variable}`}>
      <body>
        <a className="skip" href="#content">Skip to content</a>
        <Bar />
        <main id="content">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
