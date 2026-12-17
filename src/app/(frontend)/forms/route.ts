import { getPayload, type RequiredDataFromCollectionSlug } from 'payload'
import config from '@payload-config'

/**
 * Point d'envoi public des formulaires du site (besoin, candidature,
 * territoire, contact, inscription event).
 *
 * Protection anti-spam :
 *  - champ « honeypot » invisible `hp` : rempli = robot → on ignore
 *    silencieusement (réponse 200 pour ne pas renseigner le bot) ;
 *  - l'endpoint REST public de Payload (`/api/submissions`) est fermé en
 *    création : toutes les demandes passent par ici, qui valide puis écrit
 *    via l'API locale (`overrideAccess`). Cela déclenche le hook d'email.
 */

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

const TYPES = new Set(['besoin', 'candidature', 'territoire', 'contact', 'event'])

const MAX = 5000
const str = (v: unknown, max = 500): string => String(v ?? '').trim().slice(0, max)
const isEmail = (s: string): boolean => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s)

export async function POST(req: Request): Promise<Response> {
  let body: Record<string, unknown>
  try {
    body = (await req.json()) as Record<string, unknown>
  } catch {
    return Response.json({ ok: false }, { status: 400 })
  }

  // Honeypot : un humain ne voit ni ne remplit ce champ.
  if (str(body.hp)) return Response.json({ ok: true })

  const type = str(body.type, 30)
  const name = str(body.name, 200)
  const email = str(body.email, 200)
  const consent = body.consent === true || body.consent === 'true'

  if (!TYPES.has(type) || !name || !isEmail(email) || !consent) {
    return Response.json({ ok: false }, { status: 400 })
  }

  const data: Record<string, unknown> = {
    type,
    name,
    email,
    consent: true,
    subject: str(body.subject),
    phone: str(body.phone, 60),
    company: str(body.company),
    profession: str(body.profession),
    city: str(body.city),
    message: str(body.message, MAX),
  }
  const group = Number(body.group)
  if (Number.isFinite(group) && group > 0) data.group = group
  const event = Number(body.event)
  if (Number.isFinite(event) && event > 0) data.event = event

  try {
    const payload = await getPayload({ config })
    await payload.create({
      collection: 'submissions',
      data: data as RequiredDataFromCollectionSlug<'submissions'>,
      overrideAccess: true,
    })
    return Response.json({ ok: true })
  } catch {
    return Response.json({ ok: false }, { status: 500 })
  }
}
