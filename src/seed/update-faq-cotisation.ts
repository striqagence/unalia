/**
 * Renseigne le montant de la cotisation dans les FAQ : remplace le placeholder
 * « [montant et modalités à préciser] » par le montant réel (1 500 € HT).
 *
 *   pnpm faq:cotisation
 *
 * Idempotent : une FAQ sans le placeholder est laissée telle quelle. Ne touche
 * QUE les réponses contenant ce placeholder, dans la collection « faqs ».
 */
import { getPayload } from 'payload'
import config from '@payload-config'

const AMOUNT = '1 500 € HT' // 1 500 € HT (espaces insécables)
const PLACEHOLDER = '[montant et modalités à préciser]'

const payload = await getPayload({ config })

const res = await payload.find({
  collection: 'faqs',
  where: { answer: { like: '%montant et modalités%' } },
  limit: 100,
  depth: 0,
})

let changed = 0
for (const faq of res.docs) {
  const f = faq as { id: string | number; question?: string; answer?: string }
  if (!f.answer || !f.answer.includes(PLACEHOLDER)) continue
  const answer = f.answer
    .replace(`une cotisation ${PLACEHOLDER}`, `une cotisation de ${AMOUNT}`)
    .replace(`Oui, ${PLACEHOLDER}`, `Oui, ${AMOUNT}`)
    .replace(PLACEHOLDER, AMOUNT) // filet de sécurité si une autre formulation subsiste
  await payload.update({ collection: 'faqs', id: f.id, data: { answer } as never })
  changed++
  console.log(`Cotisation renseignée : « ${f.question ?? f.id} »`)
}

console.log(`Terminé — ${changed} FAQ mise(s) à jour, ${res.docs.length} examinée(s).`)
process.exit(0)
