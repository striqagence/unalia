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
}: {
  id: string
  script?: string | null
}) {
  const html = getPageHtml(id)
  return (
    <>
      <div className="mq" dangerouslySetInnerHTML={{ __html: html }} />
      {script && <Script src={`/maquette/${script}.js`} strategy="afterInteractive" />}
    </>
  )
}
