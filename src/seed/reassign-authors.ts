/**
 * Rattache d'anciens articles « placeholder » (signés « [Prénom Nom] ») à de
 * vrais experts actifs du groupe Erstein, quand le métier correspond.
 *
 *   pnpm reassign:authors
 *
 * Idempotent : repère chaque article par son slug et fixe son auteur sur
 * l'expert actif indiqué. Si l'article ou l'expert est introuvable, l'article
 * est laissé tel quel (aucune erreur). Ne modifie QUE le champ « auteur » des
 * articles listés — ni leur contenu, ni aucun autre contenu.
 */
import { getPayload } from 'payload'
import config from '@payload-config'

// article slug  →  slug de l'expert réel (actif) qui le signe désormais
const MAP: Record<string, string> = {
  'premier-cadre-clauses-contrat': 'erstein-caroline-bensmihan', // Avocat en droit du travail
  'dirigeant-etes-vous-couvert': 'erstein-sebastien-vonesch', // Courtier en protection sociale et retraite
  // En attendant un expert du métier « informatique », l'article cyberattaque
  // est signé par Audrey Braun.
  'cyberattaque-trois-reflexes': 'erstein-audrey-braun',
}

const payload = await getPayload({ config })

for (const [articleSlug, authorSlug] of Object.entries(MAP)) {
  const article = await payload.find({
    collection: 'articles',
    where: { slug: { equals: articleSlug } },
    limit: 1,
    depth: 0,
  })
  if (!article.docs[0]) {
    console.warn(`  ⚠ article introuvable (${articleSlug}) — ignoré`)
    continue
  }

  const author = await payload.find({
    collection: 'experts',
    where: { slug: { equals: authorSlug }, active: { equals: true } },
    limit: 1,
    depth: 0,
  })
  if (!author.docs[0]) {
    console.warn(`  ⚠ expert actif introuvable (${authorSlug}) — ${articleSlug} laissé tel quel`)
    continue
  }

  await payload.update({
    collection: 'articles',
    id: article.docs[0].id,
    data: { author: author.docs[0].id } as never,
  })
  console.log(`Auteur rattaché : ${articleSlug} → ${author.docs[0].name}`)
}

console.log('Terminé.')
process.exit(0)
