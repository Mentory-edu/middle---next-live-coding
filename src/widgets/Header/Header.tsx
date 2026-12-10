import Link from 'next/link';

export function Header() {
  return (
    <header>
      <Link prefetch={true} href="/">
        Лого
      </Link>
      <nav className="flex gap-4 justify-center">
        <Link prefetch={true} href="/about">
          About
        </Link>
        <Link prefetch={true} href="/about-test">
          About test
        </Link>
        <Link prefetch={true} href="/articles">
          Articles
        </Link>
        <Link prefetch={true} href="/signin">
          Auth
        </Link>
      </nav>
      <p>Материалы по Frontend разработке</p>
    </header>
  );
}
