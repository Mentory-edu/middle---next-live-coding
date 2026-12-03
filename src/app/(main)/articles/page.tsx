import { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Articles Page',
  description: 'List of all articles'
}

const mock = [
  {
    title: 'Article 1',
    content: 'Content for Article 1'
  },
  {
    title: 'Article 2',
    content: 'Content for Article 2'
  },
  {
    title: 'Article 3',
    content: 'Content for Article 3'
  },
  {
    title: 'Article 4',
    content: 'Content for Article 4'
  }
]

async function getArticles() {
  console.log('Fetching articles...')
  return mock
}

export default async function ArticlesPage() {
  const articles = await getArticles()

  return (
    <div>
      <Link href="/articles/archive">Archive</Link>
      <ul>
        {articles.map((article, index) => (
          <li key={index}>
            <h2>{article.title}</h2>
            <p>{article.content}</p>
          </li>
        ))}
      </ul>
    </div>
  )
}
