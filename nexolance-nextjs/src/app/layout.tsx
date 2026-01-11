import type { Metadata } from 'next';
import './globals.scss';
import BootstrapProvider from '@/components/BootstrapProvider';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import CookieConsent from '@/components/CookieConsent';
import GoogleAnalytics from '@/components/GoogleAnalytics';
import { generateSmartMetadata } from '@/lib/seo-config';
import { generateStructuredData } from '@/lib/schema-generator';

export const metadata: Metadata = generateSmartMetadata({}); // Default Main Site Metadata

const jsonLd = generateStructuredData({}); // Default Org Schema

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <GoogleAnalytics gaId="G-PLACEHOLDER" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <BootstrapProvider>
          <div className="d-flex flex-column min-vh-100">
            <Header />
            <main className="flex-grow-1">
              {children}
            </main>
            <Footer />
            <CookieConsent />
          </div>
        </BootstrapProvider>
      </body>
    </html>
  );
}
