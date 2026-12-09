import type { CollectionConfig } from 'payload'
import { anyone, isLoggedIn } from '../access'

export const Media: CollectionConfig = {
  slug: 'media',
  labels: { singular: 'Média', plural: 'Médias' },
  admin: {
    group: '📰 Contenus',
    description: 'La bibliothèque d’images (photos, logos, visuels de partage).',
  },
  access: { read: anyone, create: isLoggedIn, update: isLoggedIn, delete: isLoggedIn },
  fields: [{ name: 'alt', label: 'Texte alternatif', type: 'text', required: true }],
  upload: {
    imageSizes: [
      { name: 'thumb', width: 480 },
      { name: 'card', width: 960 },
      { name: 'hero', width: 1920 },
    ],
    formatOptions: { format: 'webp', options: { quality: 82 } },
  },
}
