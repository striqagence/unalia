import { readFileSync } from 'node:fs'
import { join } from 'node:path'

/**
 * Partiels HTML repris fidèlement de la maquette validée.
 * Chaque page du site a son fichier dans `src/content/pages/<id>.html`
 * (corps de page, liens déjà convertis vers les routes réelles).
 * Les comportements interactifs correspondants sont dans
 * `public/maquette/<id>.js`, chargés via <MaquetteScripts/>.
 */
const cache = new Map<string, string>()

const dev = process.env.NODE_ENV !== 'production'

export function getPageHtml(id: string): string {
  const hit = cache.get(id)
  if (hit !== undefined && !dev) return hit
  const file = join(process.cwd(), 'src/content/pages', `${id}.html`)
  const html = readFileSync(file, 'utf8')
  cache.set(id, html)
  return html
}
