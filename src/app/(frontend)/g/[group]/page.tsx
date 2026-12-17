import type { Metadata } from 'next'
import { notFound, redirect } from 'next/navigation'
import { JsonLd } from '@/components/JsonLd'
import { MaquetteBody } from '@/components/MaquetteBody'
import {
  getExpertsByGroupSlug,
  getFamilies,
  getFaqs,
  getGroupBySlug,
  getGroups,
} from '@/lib/payload'
import { breadcrumbSchema, faqSchema, groupSchema } from '@/lib/jsonld'
import { faqRegion, groupAnimationRegion, groupExpertsRegions, nextBreakfastCard } from '@/lib/render'
import { buildMetadata } from '@/lib/seo'
import { nationalUrl } from '@/lib/site'

type Props = { params: Promise<{ group: string }> }

/** Pré-génère le site statique de chaque groupe (ISR : nouveaux groupes rendus à la demande). */
export async function generateStaticParams() {
  const groups = await getGroups()
  return groups.map((g) => ({ group: g.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const group = await getGroupBySlug((await params).group)
  if (!group) return { title: 'Groupe' }
  return buildMetadata({
    metaTitle: group.metaTitle,
    metaDescription: group.metaDescription,
    ogImage: group.ogImage,
    fallbackTitle: group.name,
    fallbackDescription: group.intro,
    fallbackImage: group.cover,
  })
}

export default async function GroupHome({ params }: Props) {
  const { group: slug } = await params
  const group = await getGroupBySlug(slug)
  if (!group) notFound()

  // Seuls les groupes ouverts au public (statut « actif ») ont un site en ligne.
  // Les groupes en création renvoient vers la liste nationale des groupes.
  if (group.status !== 'actif') redirect(nationalUrl('/les-groupes'))

  const national = nationalUrl('').replace(/\/$/, '')
  const crumb = breadcrumbSchema([
    { name: 'Accueil', url: '/' },
    { name: 'Les groupes', url: '/les-groupes' },
    { name: group.name },
  ])

  // Groupe historique et actif : gabarit complet repris de la maquette.
  if (slug === 'erstein') {
    const [experts, families, faqs] = await Promise.all([
      getExpertsByGroupSlug('erstein'),
      getFamilies(),
      getFaqs('groupe'),
    ])
    const anim = groupAnimationRegion(group)
    return (
      <>
        <JsonLd data={[groupSchema(group), crumb, faqSchema(faqs)]} />
        <MaquetteBody
          id="erstein"
          linkBase={national}
          regions={{
            ...groupExpertsRegions(experts, families),
            faq: faqRegion(faqs),
            nextbreakfast: nextBreakfastCard(),
            ...(anim ? { anim } : {}),
          }}
        />
      </>
    )
  }

  // Groupe actif sans gabarit dédié : page allégée pilotée par ses données.
  return (
    <>
      <JsonLd data={[groupSchema(group), crumb]} />
      <section className="page-hero">
      <div className="ey">{group.city}</div>
      <h1>{group.name}</h1>
      {group.intro && <p>{group.intro}</p>}
      <div className="acts" style={{ marginTop: 24 }}>
        <a className="btn bp" href={nationalUrl('/exposer-mon-besoin')}>
          Exposer mon besoin
        </a>
        <a className="btn bw" href={nationalUrl('/devenir-referent')}>
          Devenir référent de ce territoire
        </a>
      </div>
      <p className="note" style={{ marginTop: 28 }}>
        En attendant, découvrez{' '}
        <a href={nationalUrl('/les-groupes')}>les groupes Unalia</a>,{' '}
        <a href={nationalUrl('/events')}>les events</a> et{' '}
        <a href={nationalUrl('/les-expertises')}>les expertises</a>.
      </p>
      </section>
    </>
  )
}
