/**
 * Dépublie (repasse en brouillon) tous les articles des thèmes indiqués, sans
 * les supprimer : ils restent en base, visibles dans l'admin, mais disparaissent
 * du site public (la liste et le détail ne renvoient que les articles publiés).
 *
 *   pnpm unpublish:themes
 *
 * Idempotent : un article déjà en brouillon est laissé tel quel. Ne modifie QUE
 * le statut (_status) des articles concernés — ni leur contenu, ni leur thème,
 * ni aucun autre contenu.
 */
import { getPayload } from 'payload'
import config from '@payload-config'

// Thèmes dont les articles doivent repasser en brouillon.
const THEMES = ['Transmettre', 'Financer', 'Développer']

const payload = await getPayload({ config })

const res = await payload.find({
  collection: 'articles',
  where: { theme: { in: THEMES } },
  limit: 200,
  depth: 0,
})

let changed = 0
for (const article of res.docs) {
  const a = article as { id: string | number; slug?: string; theme?: string; _status?: string }
  if (a._status === 'draft') {
    console.log(`  = déjà en brouillon : ${a.slug} (${a.theme})`)
    continue
  }
  await payload.update({
    collection: 'articles',
    id: a.id,
    data: { _status: 'draft' } as never,
  })
  changed++
  console.log(`Repassé en brouillon : ${a.slug} (${a.theme})`)
}

console.log(`Terminé — ${changed} article(s) dépublié(s), ${res.docs.length} examiné(s).`)
process.exit(0)
