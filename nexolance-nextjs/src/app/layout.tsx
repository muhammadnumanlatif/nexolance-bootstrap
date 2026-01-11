import type { Metadata } from 'next';
import './globals.scss';
import BootstrapProvider from '@/components/BootstrapProvider';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';

import CookieConsent from '@/components/CookieConsent';

import GoogleAnalytics from '@/components/GoogleAnalytics';

import { defaultMetadata } from '@/lib/seo-config';

export const metadata: Metadata = defaultMetadata;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <GoogleAnalytics gaId="G-PLACEHOLDER" />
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
