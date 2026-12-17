/**
 * Met à jour l'équipe nationale et l'animation du groupe Erstein.
 *
 *   pnpm team:animation
 *
 * 1. Retire Christel Gillet de l'équipe nationale (global « settings »).
 * 2. Fixe l'animation du groupe Erstein : Audrey Braun en référente,
 *    Elena Friedrich en co-référente (relations vers des experts actifs).
 *
 * Idempotent : repère Christel par son nom normalisé et les référentes par le
 * slug de leur fiche expert. Ne touche à rien d'autre.
 */
import { getPayload } from 'payload'
import config from '@payload-config'

const norm = (s: string): string =>
  s
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .trim()

const payload = await getPayload({ config })

/* 1. Équipe nationale — retrait de Christel Gillet ---------------------- */
const settings = await payload.findGlobal({ slug: 'settings', depth: 0 })
const team = (settings.nationalTeam ?? []) as NonNullable<typeof settings.nationalTeam>
const kept = team.filter((m) => norm(m.name ?? '') !== 'christel gillet')

if (kept.length !== team.length) {
  await payload.updateGlobal({
    slug: 'settings',
    data: { nationalTeam: kept } as never,
  })
  console.log(`Christel Gillet retirée de l'équipe nationale (${team.length} → ${kept.length}).`)
} else {
  console.log('Christel Gillet déjà absente de l’équipe nationale — rien à faire.')
}

/* 2. Animation du groupe Erstein --------------------------------------- */
const expertId = async (slug: string): Promise<number | null> => {
  const res = await payload.find({
    collection: 'experts',
    where: { slug: { equals: slug }, active: { equals: true } },
    limit: 1,
    depth: 0,
  })
  return res.docs[0]?.id ?? null
}

const referentId = await expertId('erstein-audrey-braun')
const coReferentId = await expertId('erstein-elena-friedrich')

if (referentId == null) console.warn('  ⚠ Audrey Braun (expert actif) introuvable.')
if (coReferentId == null) console.warn('  ⚠ Elena Friedrich (experte active) introuvable.')

const groups = await payload.find({
  collection: 'groups',
  where: { slug: { equals: 'erstein' } },
  limit: 1,
  depth: 0,
})
const erstein = groups.docs[0]

if (!erstein) {
  console.warn('  ⚠ groupe « erstein » introuvable — animation non modifiée.')
} else if (referentId != null && coReferentId != null) {
  await payload.update({
    collection: 'groups',
    id: erstein.id,
    data: { team: { referent: referentId, coReferent: coReferentId } } as never,
  })
  console.log('Animation Erstein : Audrey Braun (référente) + Elena Friedrich (co-référente).')
} else {
  console.warn('  ⚠ référentes incomplètes — animation Erstein non modifiée.')
}

console.log('Terminé.')
process.exit(0)
