import type { CollectionConfig } from 'payload'
import { isLoggedIn, publishedOrLoggedIn } from '../access'
import { seoTab } from '../fields/seo'

/** Ressources : un article par mois, signé par un expert */
export const Articles: CollectionConfig = {
  slug: 'articles',
  labels: { singular: 'Article', plural: 'Articles' },
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'theme', 'author', '_status'],
    group: '📰 Contenus',
    description: 'Les articles de la rubrique Ressources (un par mois, signé par un expert).',
  },
  defaultSort: '-publishedAt',
  versions: { drafts: true },
  access: { read: publishedOrLoggedIn, create: isLoggedIn, update: isLoggedIn, delete: isLoggedIn },
  fields: [
    {
      name: 'slug',
      label: 'Adresse (slug)',
      type: 'text',
      required: true,
      unique: true,
      admin: {
        position: 'sidebar',
        description: 'Adresse de l’article : /ressources/mon-article (minuscules, sans accents).',
      },
    },
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Contenu',
          fields: [
            { name: 'title', label: 'Titre', type: 'text', required: true },
            {
              type: 'row',
              fields: [
                {
                  name: 'theme',
                  label: 'Thème',
                  type: 'select',
                  required: true,
                  options: ['Transmettre', 'Financer', 'Recruter', 'Protéger', 'Développer'].map(
                    (v) => ({ label: v, value: v }),
                  ),
                },
                { name: 'readingTime', label: 'Temps de lecture (min)', type: 'number' },
                { name: 'publishedAt', label: 'Date de publication', type: 'date' },
              ],
            },
            { name: 'author', label: 'Auteur', type: 'relationship', relationTo: 'experts' },
            { name: 'excerpt', label: 'Chapô', type: 'textarea' },
            {
              name: 'keyPoints',
              label: 'L’essentiel de cet article',
              type: 'array',
              labels: { singular: 'Point clé', plural: 'Points clés' },
              admin: {
                description:
                  'Les points clés, affichés en tête d’article (résumé repris par les moteurs de recherche et les IA). 3 à 5 points idéalement.',
              },
              fields: [{ name: 'point', label: 'Point clé', type: 'text', required: true }],
            },
            { name: 'cover', label: 'Image', type: 'upload', relationTo: 'media' },
            { name: 'content', label: 'Contenu', type: 'richText', required: true },
            {
              name: 'faq',
              label: 'FAQ (questions fréquentes)',
              type: 'array',
              labels: { singular: 'Question', plural: 'Questions' },
              admin: {
                description:
                  'Questions/réponses affichées en bas d’article et exposées en données structurées (FAQPage) pour le référencement et les IA.',
              },
              fields: [
                { name: 'question', label: 'Question', type: 'text', required: true },
                { name: 'answer', label: 'Réponse', type: 'textarea', required: true },
              ],
            },
            {
              name: 'relatedProfessions',
              label: 'Experts associés au sujet',
              type: 'relationship',
              relationTo: 'professions',
              hasMany: true,
            },
          ],
        },
        seoTab,
      ],
    },
  ],
}
