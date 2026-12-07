import type { CollectionConfig } from 'payload'
import { isLoggedIn, publishedOrLoggedIn } from '../access'

/** Ressources : un article par mois, signé par un expert */
export const Articles: CollectionConfig = {
  slug: 'articles',
  labels: { singular: 'Article', plural: 'Articles' },
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'theme', 'author', '_status'],
    group: 'Contenus',
  },
  defaultSort: '-publishedAt',
  versions: { drafts: true },
  access: { read: publishedOrLoggedIn, create: isLoggedIn, update: isLoggedIn, delete: isLoggedIn },
  fields: [
    { name: 'title', label: 'Titre', type: 'text', required: true },
    { name: 'slug', type: 'text', required: true, unique: true },
    {
      type: 'row',
      fields: [
        {
          name: 'theme',
          label: 'Thème',
          type: 'select',
          required: true,
          options: ['Transmettre', 'Financer', 'Recruter', 'Protéger', 'Développer'].map((v) => ({
            label: v,
            value: v,
          })),
        },
        { name: 'readingTime', label: 'Temps de lecture (min)', type: 'number' },
        { name: 'publishedAt', label: 'Date de publication', type: 'date' },
      ],
    },
    { name: 'author', label: 'Auteur', type: 'relationship', relationTo: 'experts' },
    { name: 'excerpt', label: 'Chapô', type: 'textarea' },
    { name: 'cover', label: 'Image', type: 'upload', relationTo: 'media' },
    { name: 'content', label: 'Contenu', type: 'richText', required: true },
    {
      name: 'relatedProfessions',
      label: 'Experts associés au sujet',
      type: 'relationship',
      relationTo: 'professions',
      hasMany: true,
    },
  ],
}
