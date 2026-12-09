import './globals.css';
import { Providers } from './providers';
import { Unbounded, Cormorant_Garamond, Manrope, JetBrains_Mono } from 'next/font/google';
import { SmoothScroll } from './smooth-scroll-controller';

const unbounded = Unbounded({
  subsets: ['latin', 'cyrillic'],
  weight: ['400', '600', '700', '800', '900'],
  variable: '--font-unbounded',
  display: 'swap',
});

const cormorantGaramond = Cormorant_Garamond({
  subsets: ['latin', 'cyrillic'],
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant-garamond',
  display: 'swap',
});

const manrope = Manrope({
  subsets: ['latin', 'cyrillic'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-manrope',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin', 'cyrillic'],
  weight: ['400', '500', '600'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
});

export const metadata = {
  title: "Тату Салон Запоріжжя: від 500 грн | Тату-майстер Анна Сухан",
  description: "Професійне художнє татуювання в центрі Запоріжжя (вул. Олександрівська, 84). Авторські ескізи, міні-тату та перекриття від 500 грн. Безкоштовна консультація та знижка 20% на перший запис.",
};

export const siteConfig: Record<string, string> = {
  language: "uk",
  theme: "dark",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang={siteConfig.language || 'en'} suppressHydrationWarning className={`${unbounded.variable} ${cormorantGaramond.variable} ${manrope.variable} ${jetbrainsMono.variable}`}>
      <body>
        <SmoothScroll />
        {siteConfig.customHead ? (
          <div data-custom-code="head" style={{ display: 'contents' }} suppressHydrationWarning dangerouslySetInnerHTML={{ __html: siteConfig.customHead }} />
        ) : null}
        <Providers>{children}</Providers>
        {siteConfig.customBody ? (
          <div data-custom-code="body" style={{ display: 'contents' }} suppressHydrationWarning dangerouslySetInnerHTML={{ __html: siteConfig.customBody }} />
        ) : null}
      </body>
    </html>
  );
}
