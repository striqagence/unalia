import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { MaquetteBody } from '@/components/MaquetteBody'
import { getArticleBySlug, getArticles } from '@/lib/payload'
import { articleDetailHtml } from '@/lib/render'
import { buildMetadata } from '@/lib/seo'

type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const article = await getArticleBySlug((await params).slug)
  if (!article) return { title: 'Article' }
  return buildMetadata({
    metaTitle: article.metaTitle,
    metaDescription: article.metaDescription,
    ogImage: article.ogImage,
    fallbackTitle: article.title,
    fallbackDescription: article.excerpt,
    fallbackImage: article.cover,
  })
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params
  const article = await getArticleBySlug(slug)
  if (!article) notFound()
  const all = await getArticles()
  const related = all.filter((a) => a.slug !== slug)
  return <MaquetteBody html={articleDetailHtml(article, related)} />
}
