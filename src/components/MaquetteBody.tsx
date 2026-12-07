import Script from 'next/script'
import { getPageHtml } from '@/lib/maquette'

/**
 * Rend le corps d'une page repris de la maquette (`src/content/pages/<id>.html`)
 * et, si présents, ses comportements interactifs (`public/maquette/<id>.js`).
 *
 * Le conteneur est en `display:contents` (classe .mq) pour que les sections se
 * comportent comme des enfants directs de <main> (marges, sélecteurs voisins).
 */
export function MaquetteBody({ id, withScript = true }: { id: string; withScript?: boolean }) {
  const html = getPageHtml(id)
  return (
    <>
      <div className="mq" dangerouslySetInnerHTML={{ __html: html }} />
      {withScript && <Script src={`/maquette/${id}.js`} strategy="afterInteractive" />}
    </>
  )
}
