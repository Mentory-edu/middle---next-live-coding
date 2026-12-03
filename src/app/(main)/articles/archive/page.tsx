import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle
} from '@/shared/ui/card'
import { Metadata } from 'next/dist/lib/metadata/types/metadata-interface'

export const metadata: Metadata = {
  title: 'Archive Page',
  description: 'Archive of all articles'
}

export default function ArchivePage() {
  return (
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
  )
}
