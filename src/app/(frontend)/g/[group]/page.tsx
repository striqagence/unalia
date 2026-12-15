import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { JsonLd } from '@/components/JsonLd'
import { MaquetteBody } from '@/components/MaquetteBody'
import { getExpertsByGroupSlug, getFamilies, getFaqs, getGroupBySlug } from '@/lib/payload'
import { breadcrumbSchema, faqSchema, groupSchema } from '@/lib/jsonld'
import { faqRegion, groupExpertsRegions } from '@/lib/render'
import { buildMetadata } from '@/lib/seo'
import { GROUPS_LIVE, nationalUrl } from '@/lib/site'

type Props = { params: Promise<{ group: string }> }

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
  // Sites de groupe fermés au public pour le moment (le proxy redirige déjà,
  // ceci garantit un 404 même si la page est atteinte autrement).
  if (!GROUPS_LIVE) notFound()

  const { group: slug } = await params
  const group = await getGroupBySlug(slug)
  if (!group) notFound()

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
    return (
      <>
        <JsonLd data={[groupSchema(group), crumb, faqSchema(faqs)]} />
        <MaquetteBody
          id="erstein"
          linkBase={national}
          regions={{ ...groupExpertsRegions(experts, families), faq: faqRegion(faqs) }}
        />
      </>
    )
  }

  // Groupes en création : page allégée, pilotée par les données du groupe.
  return (
    <>
      <JsonLd data={[groupSchema(group), crumb]} />
      <section className="page-hero">
      <div className="ey">
        {group.city}
        {group.status === 'creation' ? ' · groupe en création' : ''}
      </div>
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
