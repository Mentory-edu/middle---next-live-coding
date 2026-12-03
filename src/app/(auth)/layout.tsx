import '@/app/globals.css'
import { Header } from '@/widgets/Header/Header'

export default function AuthLayout({ children }: LayoutProps<'/'>) {
  return (
    <html>
      <body className="min-h-full flex flex-col p-4">
        <Header />
        <main>{children}</main>
      </body>
    </html>
  )
}
