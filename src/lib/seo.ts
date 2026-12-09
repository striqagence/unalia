import type { Metadata } from 'next'
import type { Media, Setting } from '@/payload-types'
import { getSettings } from '@/lib/payload'

type Upload = Media | number | null | undefined

function imageUrl(m: Upload): string | undefined {
  return m && typeof m === 'object' && m.url ? m.url : undefined
}

/**
 * Construit les métadonnées d'une page (titre, description, aperçu de partage)
 * à partir des champs de l'onglet SEO, avec repli sur le contenu de la page.
 * Les URLs d'images relatives sont résolues en absolu via `metadataBase`
 * (défini dans le layout). Sans titre (ni SEO ni repli), on laisse le titre
 * par défaut du layout s'appliquer.
 */
export function buildMetadata(opts: {
  metaTitle?: string | null
  metaDescription?: string | null
  ogImage?: Upload
  fallbackTitle?: string | null
  fallbackDescription?: string | null
  fallbackImage?: Upload
}): Metadata {
  const title = opts.metaTitle || opts.fallbackTitle || undefined
  const description = opts.metaDescription || opts.fallbackDescription || undefined
  const image = imageUrl(opts.ogImage) || imageUrl(opts.fallbackImage)

  return {
    ...(title ? { title } : {}),
    ...(description ? { description } : {}),
    openGraph: {
      ...(title ? { title } : {}),
      ...(description ? { description } : {}),
      ...(image ? { images: [{ url: image }] } : {}),
    },
  }
}

/* ------------------------------------------------------------------ */
/* SEO des pages statiques : réglages éditables + repli par défaut     */
/* ------------------------------------------------------------------ */

export type SeoPageKey = keyof NonNullable<Setting['seoPages']>

/**
 * Repli par défaut de chaque page statique (déjà optimisé), utilisé tant que
 * le champ correspondant des Réglages n'est pas renseigné.
 * `title` absent sur l'accueil : le titre de marque complet du layout s'applique.
 * Espaces insécables ( ) avant « : ? ! » conformément à la charte.
 */
const PAGE_FALLBACKS: Record<SeoPageKey, { title?: string; description: string }> = {
  home: {
    description:
      'Unalia réunit des experts indépendants autour des dirigeants de TPE-PME : un seul point d’entrée, chaque décision éclairée sous tous ses angles.',
  },
  leReseau: {
    title: 'Le réseau',
    description:
      'Le réseau Unalia : des experts indépendants complémentaires, réunis par territoire autour des dirigeants, et une équipe nationale qui l’anime.',
  },
  lesExpertises: {
    title: 'Les expertises',
    description:
      'Droit, chiffres, patrimoine, équipe, développement : les métiers d’experts Unalia et les situations où chacun aide concrètement un dirigeant.',
  },
  lesGroupes: {
    title: 'Les groupes',
    description:
      'Les groupes Unalia, territoire par territoire : experts locaux, events et référents. Trouvez le groupe proche de chez vous ou créez le vôtre.',
  },
  events: {
    title: 'Events',
    description:
      'Les events Unalia : conférences, tables rondes et rencontres entre experts et dirigeants de TPE-PME. Comptes rendus et prochains rendez-vous.',
  },
  ressources: {
    title: 'Ressources',
    description:
      'Les ressources Unalia : articles et conseils d’experts pour transmettre, financer, recruter, protéger et développer votre entreprise.',
  },
  exposerMonBesoin: {
    title: 'Exposer mon besoin',
    description:
      'Dirigeant de TPE-PME ? Exposez votre besoin à Unalia : les bons experts, coordonnés autour de vous, vous répondent d’une seule voix.',
  },
  devenirReferent: {
    title: 'Devenir référent',
    description:
      'Devenez référent Unalia de votre territoire : fédérez des experts indépendants et créez votre groupe local au service des dirigeants.',
  },
  rejoindre: {
    title: 'Rejoindre',
    description:
      'Expert indépendant ? Rejoignez Unalia : un réseau d’entraide entre métiers complémentaires, au service des dirigeants de TPE-PME.',
  },
}

/**
 * Métadonnées d'une page statique : champ « SEO des pages » des Réglages
 * s'il est renseigné, sinon le repli par défaut optimisé ci-dessus.
 */
export async function pageMetadata(key: SeoPageKey): Promise<Metadata> {
  const settings = await getSettings()
  const seo = settings?.seoPages?.[key] as
    | { metaTitle?: string | null; metaDescription?: string | null; ogImage?: Upload }
    | undefined
  const fb = PAGE_FALLBACKS[key]
  return buildMetadata({
    metaTitle: seo?.metaTitle,
    metaDescription: seo?.metaDescription,
    ogImage: seo?.ogImage,
    fallbackTitle: fb.title,
    fallbackDescription: fb.description,
  })
}
