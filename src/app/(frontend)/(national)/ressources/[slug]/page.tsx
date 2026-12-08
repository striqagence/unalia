import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { MaquetteBody } from '@/components/MaquetteBody'
import { getArticleBySlug, getArticles } from '@/lib/payload'
import { articleDetailHtml } from '@/lib/render'

type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const article = await getArticleBySlug((await params).slug)
  return { title: article?.title ?? 'Article' }
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params
  const article = await getArticleBySlug(slug)
  if (!article) notFound()
  const all = await getArticles()
  const related = all.filter((a) => a.slug !== slug)
  return <MaquetteBody html={articleDetailHtml(article, related)} />
}
