import { notFound, redirect } from "next/navigation";
import { getArticleBySlug } from "../data";
import { connection } from "next/dist/server/web/exports";

type Props = {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
};

const Page = async ({ params, searchParams }: Props) => {
  await connection();

  const randomNumber = Math.floor(Math.random() * 10);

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
      <p>Random Number: {randomNumber}</p>
    </div>
  );
};

export default Page;
