import { cn } from '@/shared/lib/utils';
import { AboutHeader } from '@/widgets/AboutHeader/AboutHeader';

export default function AboutLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="en" className="h-full">
      <body className="min-h-full flex flex-col">
        <AboutHeader />
        <main>{children}</main>
      </body>
    </html>
  );
}
