import Link from 'next/link';

export function AboutHeader() {
  return (
    <header className="flex flex-col items-center gap-4 bg-amber-200">
      <Link href="/">О нас</Link>
      <nav className="flex gap-4 justify-center">
        <Link href="/about">About</Link>
        <Link href="/articles">Articles</Link>
      </nav>
      <p>Материалы по Frontend разработке</p>
    </header>
  );
}
