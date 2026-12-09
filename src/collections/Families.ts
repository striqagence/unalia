import type { CollectionConfig } from 'payload'
import { anyone, isNationalAccess } from '../access'

/** Familles d’expertises : Droit, Chiffres et financement, Protection et patrimoine, Équipe et dirigeant, Développement */
export const Families: CollectionConfig = {
  slug: 'families',
  labels: { singular: 'Famille d’expertises', plural: 'Familles d’expertises' },
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'order'],
    group: '🎓 Expertises',
    description: 'Les grandes familles d’expertises (Droit, Chiffres, Patrimoine…).',
  },
  defaultSort: 'order',
  access: {
    read: anyone,
    create: isNationalAccess,
    update: isNationalAccess,
    delete: isNationalAccess,
  },
  fields: [
    { name: 'name', label: 'Nom', type: 'text', required: true },
    { name: 'slug', type: 'text', required: true, unique: true },
    { name: 'tagline', label: 'Phrase d’intention', type: 'text' },
    {
      name: 'summary',
      label: 'Résumé pour les onglets',
      type: 'text',
      admin: { description: 'Ex. : Avocats, notaire' },
    },
    {
      name: 'icon',
      label: 'Picto',
      type: 'select',
      options: ['scale', 'chart', 'umbrella', 'users', 'trend'].map((v) => ({
        label: v,
        value: v,
      })),
    },
    { name: 'order', label: 'Ordre', type: 'number', defaultValue: 0 },
  ],
}
