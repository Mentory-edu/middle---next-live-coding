import { Metadata } from 'next';
import Link from 'next/link';
import { getArticles } from './data';
import Searchfield from '@/widgets/searchfield';
import { LANGUAGES } from '@/config/i18n/languages';
import { getTranslations } from 'next-intl/server';

type Props = {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ [key: string]: string | undefined }>;
};

export async function generateStaticParams() {
  return LANGUAGES.map((lang) => ({ locale: lang.code }));
}

export async function generateMetadata({
  searchParams,
}: Props): Promise<Metadata> {
  const { query } = await searchParams;

  if (query) {
    return {
      title: `Статьи по запросу "${query}"`,
      description: `Статьи по запросу "${query}"`,
    };
  }

  const t = await getTranslations('HomePage');
  return {
    title: t('title'),
    description: t('description'),
  };
}

export default async function ArticlesPage({ searchParams }: Props) {
  const { query } = await searchParams;
  const articles = await getArticles(query);

  return (
    <div>
      <Searchfield initialQuery={query} />
      <Link href="/articles/archive">Archive</Link>
      <ul>
        {articles.map((article, index) => (
          <li key={index}>
            <h2>
              <Link href={`/articles/${article.slug}`}>{article.title}</Link>
            </h2>
            <p>{article.content}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
