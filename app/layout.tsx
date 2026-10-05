import type { Metadata, Viewport } from 'next';
import { Inter, JetBrains_Mono } from 'next/font/google';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://tonyscar47.pages.dev'),
  title: {
    default: 'TonyScar47 | Antonio Scarano',
    template: '%s | TonyScar47',
  },
  description:
    'Antonio Scarano (TonyScar47), Computer Science & Automation Engineering student and CTF player. Projects and certifications.',
  icons: { icon: '/favicon.svg' },
  openGraph: {
    title: 'TonyScar47 | Antonio Scarano',
    description: 'Computer Science & Automation Engineering student and CTF player.',
    type: 'website',
  },
};

export const viewport: Viewport = {
  themeColor: '#1e1e2e',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <body>
        <Nav />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
