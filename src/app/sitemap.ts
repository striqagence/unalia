import type { MetadataRoute } from 'next'
import { getActiveExperts, getArticles, getEvents, getGroups } from '@/lib/payload'
import { groupUrl, nationalUrl } from '@/lib/site'

/**
 * Plan du site pour les moteurs de recherche (unalia.fr/sitemap.xml).
 *
 * On liste les pages nationales statiques, chaque event et chaque ressource
 * publiés, et l'accueil de chaque groupe (servi sur son sous-domaine).
 * La page /contact est volontairement absente : elle redirige vers
 * « Exposer mon besoin », on n'indexe pas une redirection.
 *
 * Les dates de dernière modification proviennent de `updatedAt` quand il
 * existe, pour aider Google à recrawler ce qui a changé.
 */
export const dynamic = 'force-dynamic'

type Row = MetadataRoute.Sitemap[number]

const lastMod = (d?: string | null): Date | undefined => (d ? new Date(d) : undefined)

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  // Pages nationales statiques (chemin, priorité, fréquence de mise à jour).
  const staticPages: Array<{ path: string; priority: number; freq: Row['changeFrequency'] }> = [
    { path: '/', priority: 1, freq: 'weekly' },
    { path: '/le-reseau', priority: 0.8, freq: 'monthly' },
    { path: '/les-expertises', priority: 0.8, freq: 'monthly' },
    { path: '/les-groupes', priority: 0.8, freq: 'weekly' },
    { path: '/events', priority: 0.7, freq: 'weekly' },
    { path: '/ressources', priority: 0.7, freq: 'weekly' },
    { path: '/exposer-mon-besoin', priority: 0.9, freq: 'monthly' },
    { path: '/petit-dejeuner', priority: 0.6, freq: 'monthly' },
    { path: '/devenir-referent', priority: 0.6, freq: 'monthly' },
    { path: '/rejoindre', priority: 0.6, freq: 'monthly' },
    { path: '/mentions-legales', priority: 0.2, freq: 'yearly' },
  ]

  const national: Row[] = staticPages.map((p) => ({
    url: nationalUrl(p.path),
    changeFrequency: p.freq,
    priority: p.priority,
  }))

  // Contenus dynamiques publiés + accueil des groupes + fiches experts.
  const [events, articles, groups, experts] = await Promise.all([
    getEvents().catch(() => []),
    getArticles().catch(() => []),
    getGroups().catch(() => []),
    getActiveExperts().catch(() => []),
  ])

  const eventRows: Row[] = events.map((e) => ({
    url: nationalUrl(`/events/${e.slug}`),
    lastModified: lastMod(e.updatedAt),
    changeFrequency: 'monthly',
    priority: 0.6,
  }))

  const articleRows: Row[] = articles.map((a) => ({
    url: nationalUrl(`/ressources/${a.slug}`),
    lastModified: lastMod(a.updatedAt),
    changeFrequency: 'monthly',
    priority: 0.6,
  }))

  // Seuls les groupes ouverts au public (statut « actif ») ont un site indexable.
  const groupRows: Row[] = groups
    .filter((g) => g.status === 'actif')
    .map((g) => ({
      url: groupUrl(g.slug),
      lastModified: lastMod(g.updatedAt),
      changeFrequency: 'weekly' as const,
      priority: 0.7,
    }))

  // Fiches experts actifs, servies sur le sous-domaine de leur groupe (ouvert).
  const activeSlug = new Map(
    groups.filter((g) => g.status === 'actif').map((g) => [g.id, g.slug] as const),
  )
  const expertRows: Row[] = experts
    .map((e): Row | null => {
      const g = e.group
      const gid = typeof g === 'object' && g ? g.id : g
      const slug = gid != null ? activeSlug.get(gid as number) : undefined
      if (!slug) return null
      return {
        url: groupUrl(slug, `/experts/${e.slug}`),
        lastModified: lastMod(e.updatedAt),
        changeFrequency: 'monthly',
        priority: 0.5,
      }
    })
    .filter((r): r is Row => r !== null)

  return [...national, ...eventRows, ...articleRows, ...groupRows, ...expertRows]
}
