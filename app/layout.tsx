import type { Metadata } from 'next';
import localFont from 'next/font/local';
import { Navbar } from '@/components/layout/navbar';
import { Footer } from '@/components/layout/footer';
import { siteUrl, siteSchema } from '@/lib/site';
import './globals.css';

const outfit = localFont({
  src: './fonts/outfit-latin.woff2',
  weight: '100 900',
  variable: '--font-outfit',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: 'PyroStruct | Web development and SaaS design',
  authors: [{ name: 'Sagnik Datta', url: siteUrl + '/about/' }],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={outfit.variable}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(siteSchema).replace(/</g, '\\u003c') }}
        />
        <a className="skip-link" href="#main">Skip to content</a>
        <Navbar />
        <main id="main">{children}</main>
        <Footer />
        <script defer src="/controls.js" />
      </body>
    </html>
  );
}
