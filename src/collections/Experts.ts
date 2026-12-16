import type { CollectionConfig } from 'payload'
import { anyone, ownGroupOrNational } from '../access'

/** Membres des groupes */
export const Experts: CollectionConfig = {
  slug: 'experts',
  labels: { singular: 'Expert', plural: 'Experts' },
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'profession', 'group', 'active'],
    group: '🌐 Réseau',
    description: 'Les experts membres des groupes. Un expert = un métier dans un groupe.',
  },
  access: {
    read: anyone,
    create: ownGroupOrNational(),
    update: ownGroupOrNational(),
    delete: ownGroupOrNational(),
  },
  fields: [
    { name: 'name', label: 'Prénom et nom', type: 'text', required: true },
    { name: 'slug', type: 'text', required: true, unique: true },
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
          name: 'profession',
          label: 'Métier',
          type: 'relationship',
          relationTo: 'professions',
          required: true,
        },
      ],
    },
    {
      name: 'role',
      label: 'Intitulé affiché',
      type: 'text',
      admin: {
        description:
          'Intitulé exact du métier affiché sous le nom (ex. « Impulsologue indépendante »). Si vide, le nom du métier rattaché est utilisé.',
      },
    },
    { name: 'company', label: 'Structure', type: 'text' },
    { name: 'experience', label: 'Années d’expérience', type: 'text' },
    {
      name: 'expertise',
      label: 'Domaines d’expertise',
      type: 'textarea',
      admin: { description: 'Un domaine par ligne.' },
    },
    { name: 'photo', label: 'Photo', type: 'upload', relationTo: 'media' },
    {
      name: 'photoUrl',
      label: 'Photo (URL externe)',
      type: 'text',
      admin: {
        description:
          'URL d’une photo hébergée ailleurs, utilisée si aucune photo n’est téléversée ci-dessus.',
      },
    },
    { name: 'bio', label: 'Présentation', type: 'richText' },
    {
      name: 'contact',
      type: 'group',
      fields: [
        { name: 'email', type: 'email' },
        { name: 'phone', label: 'Téléphone', type: 'text' },
        { name: 'website', label: 'Site web', type: 'text' },
        { name: 'linkedin', label: 'LinkedIn', type: 'text' },
      ],
    },
    { name: 'active', label: 'Membre actif', type: 'checkbox', defaultValue: true },
  ],
}
