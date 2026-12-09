import type { CollectionConfig } from 'payload'
import { ownGroupOrNational, publishedOrLoggedIn } from '../access'
import { seoTab } from '../fields/seo'

export const Events: CollectionConfig = {
  slug: 'events',
  labels: { singular: 'Event', plural: 'Events' },
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'group', 'date', '_status'],
    group: '📰 Contenus',
    description: 'Les events des groupes (petits-déjeuners, soirées, rencontres…).',
  },
  defaultSort: '-date',
  versions: { drafts: true },
  access: {
    read: publishedOrLoggedIn,
    create: ownGroupOrNational(),
    update: ownGroupOrNational(),
    delete: ownGroupOrNational(),
  },
  fields: [
    {
      name: 'slug',
      label: 'Adresse (slug)',
      type: 'text',
      required: true,
      unique: true,
      admin: {
        position: 'sidebar',
        description: 'Adresse de l’event : /events/mon-event (minuscules, sans accents).',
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
                  name: 'group',
                  label: 'Groupe',
                  type: 'relationship',
                  relationTo: 'groups',
                  required: true,
                },
                {
                  name: 'date',
                  label: 'Date et heure',
                  type: 'date',
                  required: true,
                  admin: { date: { pickerAppearance: 'dayAndTime' } },
                },
              ],
            },
            {
              name: 'format',
              label: 'Format',
              type: 'select',
              options: [
                'Conférence',
                'Table ronde',
                'Soirée thématique',
                'Rencontres',
                'Inauguration',
                'Ateliers',
              ].map((v) => ({ label: v, value: v })),
            },
            { name: 'place', label: 'Lieu', type: 'text' },
            { name: 'excerpt', label: 'Résumé', type: 'textarea' },
            { name: 'cover', label: 'Photo', type: 'upload', relationTo: 'media' },
            { name: 'content', label: 'Programme / compte rendu', type: 'richText' },
            {
              name: 'registration',
              label: 'Inscriptions',
              type: 'group',
              fields: [
                { name: 'open', label: 'Inscriptions ouvertes', type: 'checkbox' },
                { name: 'capacity', label: 'Nombre de places', type: 'number' },
                { name: 'price', label: 'Tarif (vide = gratuit)', type: 'text' },
              ],
            },
            { name: 'gallery', label: 'Galerie', type: 'upload', relationTo: 'media', hasMany: true },
          ],
        },
        seoTab,
      ],
    },
  ],
}
