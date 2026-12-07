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
 */
export function MaquetteBody({
  id,
  script = 'common',
  linkBase,
}: {
  id: string
  script?: string | null
  /** Sur un site de groupe : préfixe absolu vers le national pour les liens
   *  racine (ex. https://unalia.fr), afin de ne pas rester sur le sous-domaine. */
  linkBase?: string
}) {
  let html = getPageHtml(id)
  if (linkBase) html = html.replaceAll('href="/', `href="${linkBase}/`)
  return (
    <>
      <div className="mq" dangerouslySetInnerHTML={{ __html: html }} />
      {script && <Script src={`/maquette/${script}.js`} strategy="afterInteractive" />}
    </>
  )
}
