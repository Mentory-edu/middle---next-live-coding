import {useTranslations} from 'next-intl';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle
} from '@/shared/ui/card'
import { Metadata } from 'next'
import { LANGUAGES } from '@/config/i18n/languages';
import { getTranslations } from 'next-intl/server';

export async function generateStaticParams() {
  return LANGUAGES.map((lang) => ({locale: lang.code}));
}

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations('HomePage');
  return {
    title: t('title'),
    description: t('description')
  }
}

export default function Home() {
  const t = useTranslations('HomePage');

  return (
    <div>
      <h1>{t('title')}</h1>
      <p>Материалы по Frontend разработке</p>
      <p>{t('description')}</p>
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
