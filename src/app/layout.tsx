import './globals.css'
// import { cn } from '@/shared/lib/utils';
import { Header } from '@/widgets/Header/Header'

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html
      lang="en"
      className="h-full"
    >
      <body className="min-h-full flex flex-col">
        <Header />
        <main>{children}</main>
      </body>
    </html>
  )
}
