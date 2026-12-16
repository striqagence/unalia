import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { JsonLd } from '@/components/JsonLd'
import { MaquetteBody } from '@/components/MaquetteBody'
import { getExpertBySlug } from '@/lib/payload'
import { breadcrumbSchema } from '@/lib/jsonld'
import { expertDetailHtml } from '@/lib/render'
import { buildMetadata } from '@/lib/seo'

type Props = { params: Promise<{ slug: string }> }

const asObj = <T,>(v: number | T | null | undefined): T | null =>
  v && typeof v === 'object' ? (v as T) : null

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const expert = await getExpertBySlug((await params).slug)
  if (!expert) return { title: 'Expert' }
  const prof = asObj<{ name?: string }>(expert.profession)
  const group = asObj<{ city?: string }>(expert.group)
  const role = expert.role || prof?.name || ''
  const desc =
    `${expert.name}, ${role}` + (group?.city ? `, membre du groupe Unalia ${group.city}.` : '.')
  return buildMetadata({
    fallbackTitle: `${expert.name}${role ? ` · ${role}` : ''}`,
    fallbackDescription: desc,
  })
}

export default async function ExpertPage({ params }: Props) {
  const expert = await getExpertBySlug((await params).slug)
  if (!expert) notFound()
  const prof = asObj<{ name?: string }>(expert.profession)
  const group = asObj<{ city?: string }>(expert.group)
  const role = expert.role || prof?.name || ''
  const person = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: expert.name,
    jobTitle: role,
    ...(group?.city ? { worksFor: { '@type': 'Organization', name: `Unalia ${group.city}` } } : {}),
  }
  return (
    <>
      <JsonLd
        data={[
          person,
          breadcrumbSchema([
            { name: 'Accueil', url: '/' },
            { name: 'Les groupes', url: '/les-groupes' },
            { name: expert.name },
          ]),
        ]}
      />
      <MaquetteBody html={expertDetailHtml(expert)} />
    </>
  )
}
