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
