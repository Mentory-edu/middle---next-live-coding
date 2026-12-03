import { Avatar } from '@/shared/ui/avatar'
import Link from 'next/link'

export function AboutHeader() {
  return (
    <header className="flex justify-between items-center">
      <Link
        prefetch={true}
        href="/"
      >
        Лого About
      </Link>
      <nav className="flex gap-4 justify-center">
        <Link
          prefetch={true}
          href="/articles"
        >
          Articles
        </Link>
        <Link
          prefetch={true}
          href="/signin"
        >
          Auth
        </Link>
      </nav>
      <div>
        <Avatar />
      </div>
    </header>
  )
}
