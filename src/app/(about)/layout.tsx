import '@/app/globals.css'
import { AboutHeader } from '@/widgets/AboutHeader/AboutHeader'

export default function AboutLayout({ children }: LayoutProps<'/'>) {
  return (
    <html>
      <body className="min-h-full flex flex-col p-4">
        <AboutHeader />
        <main>{children}</main>
      </body>
    </html>
  )
}
