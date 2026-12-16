/**
 * Renomme le groupe « Unalia Strasbourg » (en création) en « Unalia Mulhouse »
 * (en création), et met à jour le bandeau national en conséquence.
 *
 *   pnpm rename:mulhouse
 *
 * Idempotent : repère le groupe par son slug. S'il trouve encore « strasbourg »,
 * il le met à jour (slug, nom, ville, position sur la carte). S'il trouve déjà
 * « mulhouse », il ne touche à rien. Aucun doublon, aucune suppression.
 *
 * Ne modifie QUE le groupe concerné et le texte du bandeau (global settings) ;
 * les experts, articles et autres groupes ne sont pas touchés.
 */
import { getPayload } from 'payload'
import config from '@payload-config'

const payload = await getPayload({ config })

const strasbourg = await payload.find({
  collection: 'groups',
  where: { slug: { equals: 'strasbourg' } },
  limit: 1,
  depth: 0,
})

if (strasbourg.docs[0]) {
  const id = strasbourg.docs[0].id
  await payload.update({
    collection: 'groups',
    id,
    data: {
      slug: 'mulhouse',
      name: 'Unalia Mulhouse',
      city: 'Mulhouse',
      location: { lat: 47.75, lng: 7.34 },
    },
  })
  console.log(`Groupe #${id} renommé : Unalia Strasbourg → Unalia Mulhouse`)
} else {
  const mulhouse = await payload.find({
    collection: 'groups',
    where: { slug: { equals: 'mulhouse' } },
    limit: 1,
    depth: 0,
  })
  console.log(
    mulhouse.docs[0]
      ? 'Groupe « mulhouse » déjà en place — rien à faire.'
      : 'Aucun groupe « strasbourg » ni « mulhouse » trouvé — rien à faire.',
  )
}

// Bandeau national : « Strasbourg et Annecy » → « Mulhouse et Annecy »
const settings = await payload.findGlobal({ slug: 'settings', depth: 0 })
const banner = settings?.banner
if (banner?.text && banner.text.includes('Strasbourg')) {
  await payload.updateGlobal({
    slug: 'settings',
    data: { banner: { ...banner, text: banner.text.replace('Strasbourg', 'Mulhouse') } },
  })
  console.log('Bandeau national mis à jour.')
}

console.log('Terminé.')
process.exit(0)
