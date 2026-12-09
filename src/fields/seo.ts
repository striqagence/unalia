import type { Field, Tab } from 'payload'

/**
 * Les trois champs de référencement, en fabrique pour pouvoir les réutiliser
 * (onglet SEO d'une collection, ou groupe « SEO des pages » des Réglages).
 * Une fabrique (et non une constante partagée) évite tout effet de bord entre
 * plusieurs emplacements.
 */
export const seoFields = (): Field[] => [
  {
    name: 'metaTitle',
    label: 'Titre SEO',
    type: 'text',
    admin: {
      description: 'Titre affiché dans Google et l’onglet du navigateur. Idéalement ~60 caractères.',
    },
  },
  {
    name: 'metaDescription',
    label: 'Description SEO',
    type: 'textarea',
    admin: {
      description:
        'Résumé affiché sous le titre dans Google et lors des partages. Idéalement ~155 caractères.',
    },
  },
  {
    name: 'ogImage',
    label: 'Image de partage',
    type: 'upload',
    relationTo: 'media',
    admin: {
      description:
        'Image affichée quand la page est partagée sur les réseaux sociaux. Idéalement 1200 × 630 px, format PNG/JPG.',
    },
  },
]

/**
 * Onglet SEO réutilisable : référencement sur les moteurs de recherche et
 * aperçu lors des partages sur les réseaux sociaux. À ajouter dans les
 * `tabs` d'une collection dont les documents ont une page publique.
 * Tous les champs sont facultatifs : vides, la page retombe sur ses propres
 * titre et résumé.
 */
export const seoTab: Tab = {
  label: 'SEO',
  description:
    'Référencement sur Google et aperçu lors des partages (LinkedIn, Facebook, X…). Facultatif : laissé vide, le titre et le résumé de la page sont utilisés.',
  fields: seoFields(),
}
