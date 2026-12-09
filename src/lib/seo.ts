import type { Metadata } from 'next'
import type { Media } from '@/payload-types'

type Upload = Media | number | null | undefined

function imageUrl(m: Upload): string | undefined {
  return m && typeof m === 'object' && m.url ? m.url : undefined
}

/**
 * Construit les métadonnées d'une page (titre, description, aperçu de partage)
 * à partir des champs de l'onglet SEO, avec repli sur le contenu de la page.
 * Les URLs d'images relatives sont résolues en absolu via `metadataBase`
 * (défini dans le layout).
 */
export function buildMetadata(opts: {
  metaTitle?: string | null
  metaDescription?: string | null
  ogImage?: Upload
  fallbackTitle: string
  fallbackDescription?: string | null
  fallbackImage?: Upload
}): Metadata {
  const title = opts.metaTitle || opts.fallbackTitle
  const description = opts.metaDescription || opts.fallbackDescription || undefined
  const image = imageUrl(opts.ogImage) || imageUrl(opts.fallbackImage)

  return {
    title,
    ...(description ? { description } : {}),
    openGraph: {
      title,
      ...(description ? { description } : {}),
      ...(image ? { images: [{ url: image }] } : {}),
    },
  }
}
