import { Metadata } from 'next'
import Link from 'next/link'
import { getArticles } from './data'
import Searchfield from "@/widgets/searchfield";

export const metadata: Metadata = {
  title: 'Articles Page',
  description: 'List of all articles'
}


export default async function ArticlesPage({searchParams}) {
	const {query} = await searchParams
	const articles = await getArticles(query)

  return (
    <div>
		<Searchfield
			initialQuery={query}
		/>
      <Link href="/articles/archive">Archive</Link>
      <ul>
        {articles.map((article, index) => (
          <li key={index}>
            <h2><Link href={`/articles/${article.slug}`}>{article.title}</Link></h2>
            <p>{article.content}</p>
          </li>
        ))}
      </ul>
    </div>
  )
}
