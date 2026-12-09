import type { CollectionConfig } from 'payload'
import { anyone, isNationalAccess } from '../access'

/** Métiers (un seul professionnel par métier dans un groupe) */
export const Professions: CollectionConfig = {
  slug: 'professions',
  labels: { singular: 'Métier', plural: 'Métiers' },
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'family', 'order'],
    group: '🎓 Expertises',
    description: 'Les métiers, rattachés à une famille d’expertises.',
  },
  defaultSort: 'order',
  access: {
    read: anyone,
    create: isNationalAccess,
    update: isNationalAccess,
    delete: isNationalAccess,
  },
  fields: [
    { name: 'name', label: 'Métier', type: 'text', required: true },
    { name: 'slug', type: 'text', required: true, unique: true },
    {
      name: 'family',
      label: 'Famille',
      type: 'relationship',
      relationTo: 'families',
      required: true,
    },
    { name: 'description', label: 'Ce qu’il apporte au dirigeant', type: 'textarea' },
    {
      name: 'situations',
      label: 'Appelez-le si…',
      type: 'array',
      fields: [{ name: 'text', label: 'Situation', type: 'text', required: true }],
    },
    { name: 'order', label: 'Ordre', type: 'number', defaultValue: 0 },
  ],
}
