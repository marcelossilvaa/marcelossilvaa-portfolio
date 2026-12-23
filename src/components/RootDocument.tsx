import '@/app/globals.css';
import { Raleway } from 'next/font/google';
import { SpeedInsights } from '@vercel/speed-insights/next';
import { Analytics } from '@vercel/analytics/react';
import { ThemeProvider } from '@/components/theme/ThemeProvider';
import { LocaleProvider, type Locale } from '@/i18n/LocaleProvider';

const relaway = Raleway({ subsets: ['latin'] });

type RootDocumentProps = {
  children: React.ReactNode;
  locale: Locale;
};

/** Documento HTML comum aos layouts raiz de cada idioma, em (pt) e (en). */
export default function RootDocument({ children, locale }: RootDocumentProps) {
  return (
    <html lang={locale === 'en' ? 'en' : 'pt-BR'}>
      <body className={relaway.className}>
        <LocaleProvider initialLocale={locale}>
          <ThemeProvider>{children}</ThemeProvider>
        </LocaleProvider>
        <SpeedInsights />
        <Analytics />
      </body>
    </html>
  );
}
