import { notFound, redirect } from 'next/navigation';
import { getArticleBySlug, getArticles } from '../data';
import { connection } from 'next/dist/server/web/exports';
import { LANGUAGES } from '@/config/i18n/languages';
import { Metadata } from 'next';

export const revalidateTime = 42500;
export const dynamicParams = true;

type Props = {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
};

export async function generateStaticParams() {
  const articles = await getArticles('');

  return articles.flatMap((article) => {
    return LANGUAGES.map((lang) => ({ locale: lang.code, slug: article.slug }));
  });
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const { title, description } = await getArticleBySlug(slug);
  return { title, description };
}

const Page = async ({ params, searchParams }: Props) => {
  await connection();

  // const randomNumber = Math.floor(Math.random() * 10);

  console.log(await searchParams);
  console.log(await params);

  const { id } = await searchParams;

  const { slug } = await params;

  const article = await getArticleBySlug(slug);

  if (!article) {
    // redirect('/articles/')
    notFound();
  }

  return (
    <div>
      News detail
      <h1>{article.title}</h1>
      <p>{article.content}</p>
      {/* <p>Random Number: {randomNumber}</p> */}
    </div>
  );
};

export default Page;
