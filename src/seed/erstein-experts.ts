/**
 * Importe les vrais experts du groupe Erstein (Cercle de La Maison du Conseil
 * & du Patrimoine) et masque les experts « placeholder » du seed initial.
 *
 *   pnpm erstein:experts
 *
 * Idempotent : chaque expert est repéré par son slug « erstein-<nom> » ; les
 * experts déjà présents sont mis à jour, pas dupliqués. Les experts du groupe
 * qui ne font pas partie de cette liste sont désactivés (masqués de la grille)
 * sans être supprimés — pour ne pas casser les auteurs d'articles éventuels.
 *
 * Ne touche QUE la collection « experts » : aucun réglage global n'est modifié.
 *
 * Chaque expert est rattaché à un métier existant (pour son classement par
 * famille) ; son intitulé exact est porté par le champ « role » (affiché tel
 * quel sous le nom). Les photos ne sont pas importées ici (stockage média à
 * confirmer) ; elles pourront être ajoutées ensuite dans le back-office.
 */
import { getPayload } from 'payload'
import config from '@payload-config'

const slugify = (s: string) =>
  s
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')

/** nom affiché · intitulé exact (role) · métier de rattachement (pour la famille) */
type E = { name: string; role: string; profession: string }

const EXPERTS: E[] = [
  { name: 'Thiffany LANAUD', role: 'Experte-comptable', profession: 'Expert-comptable' },
  {
    name: 'Nathalie ANDRES',
    role: 'Assurance Dommages & Risques d’entreprises',
    profession: 'Courtier en assurances de biens',
  },
  {
    name: 'Matthieu SCHUCK',
    role: 'RRH externalisé et coach professionnel certifié',
    profession: 'Conseil RH',
  },
  { name: 'Maïté DEBLED', role: 'Impulsologue indépendante', profession: 'Coaching de dirigeant' },
  {
    name: 'Damien BÉRANGER',
    role: 'Consultant en prévention des risques, sécurité au travail et performance',
    profession: 'Consultant QSE',
  },
  { name: 'Régis GUVEN', role: 'Courtage en énergie', profession: 'Courtier en crédit' },
  {
    name: 'Elena FRIEDRICH',
    role: 'Cabinet de recrutement multi-spécialisé',
    profession: 'Agence de recrutement',
  },
  {
    name: 'Audrey BRAUN',
    role: 'Communication et marketing digital',
    profession: 'Marketing, Communication & IA',
  },
  { name: 'Jonathan CARL', role: 'Avocat', profession: 'Avocat en droit des sociétés' },
  {
    name: 'Frédéric ZAHN',
    role: 'Consultant en cession et reprise de commerces et d’entreprises',
    profession: 'Cessions et reprises d’entreprises',
  },
  {
    name: 'Hélène VOISIN',
    role: 'Conseillère en stratégies patrimoniales',
    profession: 'Ingénierie patrimoniale',
  },
  {
    name: 'Florian CHRISTMANN',
    role: 'Conseiller en stratégies patrimoniales',
    profession: 'Ingénierie patrimoniale',
  },
  {
    name: 'Vanessa BASLI-LEININGER',
    role: 'Responsable paie et administration du personnel',
    profession: 'Conseil RH · paie',
  },
  { name: 'Caroline BENSMIHAN', role: 'Avocate', profession: 'Avocat en droit du travail' },
  {
    name: 'Sébastien VONESCH',
    role: 'Expert retraite et protection sociale – courtier en assurances',
    profession: 'Courtier en protection sociale et retraite',
  },
]

const payload = await getPayload({ config })

const group = (
  await payload.find({ collection: 'groups', where: { slug: { equals: 'erstein' } }, limit: 1 })
).docs[0]
if (!group) throw new Error('Groupe « erstein » introuvable.')

async function professionId(name: string): Promise<number | string> {
  const slug = slugify(name)
  const res = await payload.find({
    collection: 'professions',
    where: { slug: { equals: slug } },
    limit: 1,
    depth: 0,
  })
  if (!res.docs[0]) throw new Error(`Métier introuvable : « ${name} » (slug ${slug}).`)
  return res.docs[0].id
}

// 1) Désactiver tous les experts actuels du groupe (placeholders inclus).
const current = await payload.find({
  collection: 'experts',
  where: { group: { equals: group.id } },
  limit: 500,
  depth: 0,
})
for (const e of current.docs) {
  if (e.active) await payload.update({ collection: 'experts', id: e.id, data: { active: false } })
}

// 2) Créer / mettre à jour les vrais experts (actifs).
let created = 0
let updated = 0
for (const x of EXPERTS) {
  const slug = `erstein-${slugify(x.name)}`
  const profession = await professionId(x.profession)
  const data = {
    name: x.name,
    slug,
    role: x.role,
    group: group.id,
    profession,
    active: true,
  } as never
  const found = await payload.find({
    collection: 'experts',
    where: { slug: { equals: slug } },
    limit: 1,
    depth: 0,
  })
  if (found.docs[0]) {
    await payload.update({ collection: 'experts', id: found.docs[0].id, data })
    updated++
  } else {
    await payload.create({ collection: 'experts', data })
    created++
  }
}

payload.logger.info(
  `Experts Erstein : ${created} créés, ${updated} mis à jour, ${current.docs.length} experts existants passés en revue.`,
)
process.exit(0)
