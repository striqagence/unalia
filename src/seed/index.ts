/**
 * Remplit une base vide avec les contenus de départ.
 *   pnpm seed
 * Idempotent : les éléments existants (même slug) ne sont pas dupliqués.
 */
import { getPayload } from 'payload'
import config from '@payload-config'
import {
  articles,
  events,
  expertNames,
  families,
  groups,
  nationalTeam,
  PLACEHOLDER_NAME,
  professions,
} from './data'
import { faqsSeed } from './faqs.generated'

const slugify = (s: string) =>
  s
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')

const payload = await getPayload({ config })

async function upsert<T extends 'families' | 'professions' | 'groups'>(
  collection: T,
  slug: string,
  data: Record<string, unknown>,
) {
  const found = await payload.find({
    collection,
    where: { slug: { equals: slug } },
    limit: 1,
    depth: 0,
  })
  if (found.docs[0]) return found.docs[0]
  return payload.create({ collection, data: { ...data, slug } as never })
}

const famIds: Record<string, number | string> = {}
for (const [i, f] of families.entries())
  famIds[f.slug] = (await upsert('families', f.slug, { ...f, order: i })).id

const profIds: Record<string, number | string> = {}
for (const [i, [fam, name, description, situations]] of professions.entries())
  profIds[name] = (
    await upsert('professions', slugify(name), {
      name,
      description,
      family: famIds[fam],
      order: i,
      situations: situations.map((text) => ({ text })),
    })
  ).id

const groupIds: Record<string, number | string> = {}
for (const g of groups) groupIds[g.slug] = (await upsert('groups', g.slug, { ...g })).id

for (const e of events) {
  const found = await payload.find({
    collection: 'events',
    where: { slug: { equals: e.slug } },
    limit: 1,
    depth: 0,
  })
  if (found.docs[0]) continue
  await payload.create({
    collection: 'events',
    data: {
      title: e.title,
      slug: e.slug,
      group: groupIds[e.group],
      date: e.date,
      format: e.format,
      place: e.place,
      excerpt: e.excerpt,
      content: e.content,
      _status: 'published',
    } as never,
  })
}

// Un expert par métier pour Erstein (nom placeholder sauf exceptions).
const expertIds: Record<string, number | string> = {}
for (const [, [, name]] of professions.entries()) {
  const slug = `erstein-${slugify(name)}`
  const found = await payload.find({
    collection: 'experts',
    where: { slug: { equals: slug } },
    limit: 1,
    depth: 0,
  })
  const doc =
    found.docs[0] ??
    (await payload.create({
      collection: 'experts',
      data: {
        name: expertNames[name] ?? PLACEHOLDER_NAME,
        slug,
        group: groupIds['erstein'],
        profession: profIds[name],
        active: true,
      } as never,
    }))
  expertIds[name] = doc.id
}

for (const a of articles) {
  const found = await payload.find({
    collection: 'articles',
    where: { slug: { equals: a.slug } },
    limit: 1,
    depth: 0,
  })
  if (found.docs[0]) continue
  await payload.create({
    collection: 'articles',
    data: {
      title: a.title,
      slug: a.slug,
      theme: a.theme,
      readingTime: a.readingTime,
      author: expertIds[a.authorProfession],
      excerpt: a.excerpt,
      publishedAt: a.publishedAt,
      content: a.content,
      _status: 'published',
    } as never,
  })
}

for (const faq of faqsSeed) {
  const found = await payload.find({
    collection: 'faqs',
    where: { and: [{ question: { equals: faq.question } }, { pages: { in: faq.pages } }] },
    limit: 1,
    depth: 0,
  })
  if (found.docs[0]) continue
  await payload.create({
    collection: 'faqs',
    data: { question: faq.question, answer: faq.answer, pages: faq.pages, order: faq.order } as never,
  })
}

await payload.updateGlobal({
  slug: 'settings',
  data: {
    banner: {
      enabled: true,
      title: 'Unalia · réseau national',
      text: 'Strasbourg et Annecy rejoignent le réseau · d’autres groupes se créent',
      linkLabel: 'Voir les groupes',
      linkUrl: '/les-groupes',
    },
    nationalTeam,
  },
})

const { SEED_ADMIN_EMAIL: email, SEED_ADMIN_PASSWORD: password } = process.env
if (email && password) {
  const u = await payload.find({
    collection: 'users',
    where: { email: { equals: email } },
    limit: 1,
  })
  if (!u.docs[0])
    await payload.create({
      collection: 'users',
      data: { email, password, name: 'Administrateur', role: 'admin' },
    })
}

payload.logger.info('Contenus de départ importés.')
process.exit(0)
