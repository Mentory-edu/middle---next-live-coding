import {hasLocale, NextIntlClientProvider} from 'next-intl';
import './globals.css'
// import { cn } from '@/shared/lib/utils';
import { Header } from '@/widgets/Header/Header'
import { routing } from '../../config/i18n/routing';
import { notFound } from 'next/navigation';
import { setRequestLocale } from 'next-intl/server';

export default async function RootLayout({ children, params }: LayoutProps<'/'>) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);

  return (
    <html
      lang="en"
      className="h-full"
    >
      <body className="min-h-full flex flex-col">
        <Header />
        <main>
           <NextIntlClientProvider>{children}</NextIntlClientProvider>
        </main>
      </body>
    </html>
  )
}
