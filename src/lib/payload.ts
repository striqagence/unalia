import { getPayload } from 'payload'
import config from '@payload-config'

export const getPayloadClient = () => getPayload({ config })

export async function getGroupBySlug(slug: string) {
  const payload = await getPayloadClient()
  const res = await payload.find({
    collection: 'groups',
    where: { slug: { equals: slug } },
    limit: 1,
    depth: 1,
  })
  return res.docs[0] ?? null
}

/** Tous les groupes, dans l'ordre de création (Erstein, puis les suivants). */
export async function getGroups() {
  const payload = await getPayloadClient()
  const res = await payload.find({
    collection: 'groups',
    limit: 100,
    sort: 'createdAt',
    depth: 0,
  })
  return res.docs
}

/** Events publiés, du plus récent au plus ancien. */
export async function getEvents() {
  const payload = await getPayloadClient()
  const res = await payload.find({
    collection: 'events',
    where: { _status: { equals: 'published' } },
    limit: 200,
    sort: '-date',
    depth: 1,
  })
  return res.docs
}

export async function getEventBySlug(slug: string) {
  const payload = await getPayloadClient()
  const res = await payload.find({
    collection: 'events',
    where: { slug: { equals: slug }, _status: { equals: 'published' } },
    limit: 1,
    depth: 1,
  })
  return res.docs[0] ?? null
}

/** Articles publiés, du plus récent au plus ancien (auteur + métier peuplés). */
export async function getArticles() {
  const payload = await getPayloadClient()
  const res = await payload.find({
    collection: 'articles',
    where: { _status: { equals: 'published' } },
    limit: 100,
    sort: '-publishedAt',
    depth: 2,
  })
  return res.docs
}

export async function getArticleBySlug(slug: string) {
  const payload = await getPayloadClient()
  const res = await payload.find({
    collection: 'articles',
    where: { slug: { equals: slug }, _status: { equals: 'published' } },
    limit: 1,
    depth: 2,
  })
  return res.docs[0] ?? null
}

/** Experts actifs d'un groupe (métier + famille peuplés), pour la grille du site de groupe. */
export async function getExpertsByGroupSlug(slug: string) {
  const payload = await getPayloadClient()
  const res = await payload.find({
    collection: 'experts',
    where: { and: [{ active: { equals: true } }, { 'group.slug': { equals: slug } }] },
    limit: 200,
    depth: 2,
  })
  return res.docs
}

/** Tous les experts actifs (groupe peuplé), pour le plan du site. */
export async function getActiveExperts() {
  const payload = await getPayloadClient()
  const res = await payload.find({
    collection: 'experts',
    where: { active: { equals: true } },
    limit: 500,
    depth: 1,
  })
  return res.docs
}

/** Un expert actif par son slug (groupe + métier + famille peuplés), pour sa fiche. */
export async function getExpertBySlug(slug: string) {
  const payload = await getPayloadClient()
  const res = await payload.find({
    collection: 'experts',
    where: { and: [{ active: { equals: true } }, { slug: { equals: slug } }] },
    limit: 1,
    depth: 2,
  })
  return res.docs[0] ?? null
}

/** Questions fréquentes à afficher sur une page donnée, triées par ordre. */
export async function getFaqs(page: string) {
  const payload = await getPayloadClient()
  const res = await payload.find({
    collection: 'faqs',
    where: { pages: { in: [page] } },
    sort: 'order',
    limit: 100,
    depth: 0,
  })
  return res.docs
}

/** Réglages globaux du site (bandeau, contact national, équipe nationale). */
export async function getSettings() {
  const payload = await getPayloadClient()
  return payload.findGlobal({ slug: 'settings', depth: 1 })
}

/** Toutes les familles d'expertises, triées par ordre. */
export async function getFamilies() {
  const payload = await getPayloadClient()
  const res = await payload.find({ collection: 'families', sort: 'order', limit: 50, depth: 0 })
  return res.docs
}

/** Familles d'expertises et métiers, triés par ordre, pour la page Les expertises. */
export async function getExpertiseTaxonomy() {
  const payload = await getPayloadClient()
  const [families, professions] = await Promise.all([
    payload.find({ collection: 'families', sort: 'order', limit: 50, depth: 0 }),
    payload.find({ collection: 'professions', sort: 'order', limit: 200, depth: 1 }),
  ])
  return { families: families.docs, professions: professions.docs }
}
