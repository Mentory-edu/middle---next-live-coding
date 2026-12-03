import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle
} from '@/shared/ui/card'
import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Home page',
  description: 'Home page'
}

export default function Home() {
  return (
    <div>
      <h1>Платформа публикаций</h1>
      <p>Материалы по Frontend разработке</p>
      <div>
        <Card>
          <CardHeader>
            <CardTitle> Card 1</CardTitle>
            <CardDescription>Card description</CardDescription>
          </CardHeader>
          <CardContent>
            <p>Card 1 content</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle> Card 2</CardTitle>
            <CardDescription>Card description</CardDescription>
          </CardHeader>
          <CardContent>
            <p>Card 2 content</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle> Card 3</CardTitle>
            <CardDescription>Card description</CardDescription>
          </CardHeader>
          <CardContent>
            <p>Card 3 content</p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
