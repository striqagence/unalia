import type { Metadata } from 'next'
import { notFound, redirect } from 'next/navigation'
import { JsonLd } from '@/components/JsonLd'
import { MaquetteBody } from '@/components/MaquetteBody'
import { getActiveExperts, getExpertBySlug, getGroupBySlug } from '@/lib/payload'
import { breadcrumbSchema } from '@/lib/jsonld'
import { expertDetailHtml } from '@/lib/render'
import { buildMetadata } from '@/lib/seo'
import { nationalUrl } from '@/lib/site'

type Props = { params: Promise<{ group: string; slug: string }> }

/** Pré-génère la fiche statique de chaque expert actif (ISR : nouvelles fiches rendues à la demande). */
export async function generateStaticParams() {
  const experts = await getActiveExperts()
  return experts.flatMap((e) => {
    const g = typeof e.group === 'object' && e.group ? e.group : null
    return g?.slug ? [{ group: g.slug, slug: e.slug }] : []
  })
}

const asObj = <T,>(v: number | T | null | undefined): T | null =>
  v && typeof v === 'object' ? (v as T) : null

/** Vérifie que l'expert existe, est actif et appartient bien au groupe du sous-domaine. */
async function resolve(group: string, slug: string) {
  const expert = await getExpertBySlug(slug)
  if (!expert) return null
  const g = asObj<{ slug?: string }>(expert.group)
  if (!g || g.slug !== group) return null
  return expert
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { group, slug } = await params
  const expert = await resolve(group, slug)
  if (!expert) return { title: 'Expert' }
  const prof = asObj<{ name?: string }>(expert.profession)
  const g = asObj<{ city?: string }>(expert.group)
  const role = expert.role || prof?.name || ''
  const desc =
    `${expert.name}, ${role}` + (g?.city ? `, membre du groupe Unalia ${g.city}.` : '.')
  return buildMetadata({
    fallbackTitle: `${expert.name}${role ? ` · ${role}` : ''}`,
    fallbackDescription: desc,
  })
}

export default async function ExpertPage({ params }: Props) {
  const { group: groupSlug, slug } = await params

  // Seuls les groupes ouverts au public (statut « actif ») ont un site en ligne.
  const group = await getGroupBySlug(groupSlug)
  if (!group) notFound()
  if (group.status !== 'actif') redirect(nationalUrl('/les-groupes'))

  const expert = await resolve(groupSlug, slug)
  if (!expert) notFound()

  const prof = asObj<{ name?: string }>(expert.profession)
  const role = expert.role || prof?.name || ''
  const person = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: expert.name,
    jobTitle: role,
    worksFor: { '@type': 'Organization', name: `Unalia ${group.city}` },
  }
  const national = nationalUrl('').replace(/\/$/, '')
  return (
    <>
      <JsonLd
        data={[
          person,
          breadcrumbSchema([
            { name: 'Accueil', url: '/' },
            { name: 'Les groupes', url: '/les-groupes' },
            { name: group.name, url: '/les-groupes' },
            { name: expert.name },
          ]),
        ]}
      />
      <MaquetteBody html={expertDetailHtml(expert)} linkBase={national} />
    </>
  )
}
