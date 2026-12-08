import Script from 'next/script'
import { getPageHtml } from '@/lib/maquette'

/**
 * Rend le corps d'une page repris de la maquette (`src/content/pages/<id>.html`)
 * et ses comportements interactifs (`public/maquette/<script>.js`).
 *
 * Le conteneur est en `display:contents` (classe .mq) pour que les sections se
 * comportent comme des enfants directs de <main> (marges, sélecteurs voisins).
 *
 * `script` : fichier JS à charger (sans extension). « common » couvre les
 * comportements partagés (onglets « un sujet », slider « comment ça marche »,
 * formulaire multi-étapes) ; « expertises » ajoute les onglets familles.
 * `null` pour ne charger aucun script.
 *
 * `regions` : régions dynamiques pilotées par le CMS. Dans le HTML de la
 * maquette, une région est délimitée par `<!--data:nom-->…<!--/data:nom-->`.
 * Le markup entre les marqueurs (repris de la maquette) sert de contenu par
 * défaut ; si `regions.nom` est fourni, il le remplace. On conserve ainsi un
 * design fidèle, une interactivité portée par le JS de la maquette, et un
 * contenu éditable — à n'importe quelle profondeur du DOM.
 */
export function MaquetteBody({
  id,
  html: rawHtml,
  script = 'common',
  linkBase,
  regions,
}: {
  /** Identifiant du partiel `src/content/pages/<id>.html`. Ignoré si `html` est fourni. */
  id?: string
  /** HTML à rendre directement (ex. page de détail générée depuis le CMS). */
  html?: string
  script?: string | string[] | null
  /** Sur un site de groupe : préfixe absolu vers le national pour les liens
   *  racine (ex. https://unalia.fr), afin de ne pas rester sur le sous-domaine. */
  linkBase?: string
  regions?: Record<string, string>
}) {
  let html = rawHtml ?? getPageHtml(id as string)
  if (regions) html = injectRegions(html, regions)
  if (linkBase) html = html.replaceAll('href="/', `href="${linkBase}/`)
  const scripts = script == null ? [] : Array.isArray(script) ? script : [script]
  return (
    <div className="mq">
      <div style={{ display: 'contents' }} dangerouslySetInnerHTML={{ __html: html }} />
      {scripts.map((s) => (
        <Script key={s} src={`/maquette/${s}.js`} strategy="afterInteractive" />
      ))}
    </div>
  )
}

/** Remplace le contenu entre `<!--data:nom-->` et `<!--/data:nom-->`. */
function injectRegions(html: string, regions: Record<string, string>): string {
  for (const [name, content] of Object.entries(regions)) {
    if (content == null) continue
    const re = new RegExp(`(<!--data:${name}-->)[\\s\\S]*?(<!--/data:${name}-->)`)
    html = html.replace(re, (_m, open, close) => open + content + close)
  }
  return html
}
