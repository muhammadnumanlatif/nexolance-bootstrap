import type { Metadata } from 'next';
import { Inter, Outfit } from 'next/font/google';
import './globals.scss';
import BootstrapProvider from '@/components/BootstrapProvider';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import CookieConsent from '@/components/CookieConsent';
import GoogleAnalytics from '@/components/GoogleAnalytics';
import { generateSmartMetadata } from '@/lib/seo-config';
import { generateOrganizationSchema } from '@/lib/schema-generator';
import { ThemeProvider } from '@/components/ThemeProvider';
import PageTransition from '@/components/layout/PageTransition';
import ScrollProgress from '@/components/ui/ScrollProgress';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const outfit = Outfit({
  subsets: ['latin'],
  variable: '--font-outfit',
  display: 'swap',
});

export const metadata: Metadata = generateSmartMetadata({});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const orgSchema = generateOrganizationSchema();

  return (
    <html lang="en" className={`${inter.variable} ${outfit.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }}
        />
      </head>
      <body>
        <ThemeProvider>
          <GoogleAnalytics gaId="G-PLACEHOLDER" />
          <BootstrapProvider>
            <ScrollProgress />
            <div className="d-flex flex-column min-vh-100">
              <Header />
              <main className="flex-grow-1">
                <PageTransition>
                  {children}
                </PageTransition>
              </main>
              <Footer />
              <CookieConsent />
            </div>
          </BootstrapProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
