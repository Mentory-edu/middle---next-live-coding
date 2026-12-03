import '@/app/globals.css'
// import { cn } from '@/shared/lib/utils';
import { Header } from '@/widgets/Header/Header'

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html>
      <body className="min-h-full flex flex-col p-4">
        <Header />
        <main>{children}</main>
      </body>
    </html>
  )
}
