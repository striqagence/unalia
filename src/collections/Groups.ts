import type { CollectionConfig } from 'payload'
import { anyone, isNationalAccess, ownGroupOrNational } from '../access'

/** Un groupe Unalia = un territoire = un sous-domaine ({slug}.unalia.fr) */
export const Groups: CollectionConfig = {
  slug: 'groups',
  labels: { singular: 'Groupe', plural: 'Groupes' },
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'slug', 'status', 'updatedAt'],
    group: 'Réseau',
  },
  access: {
    read: anyone,
    create: isNationalAccess,
    delete: isNationalAccess,
    update: ownGroupOrNational('id'),
  },
  fields: [
    {
      name: 'name',
      label: 'Nom',
      type: 'text',
      required: true,
      admin: { description: 'Ex. : Unalia Erstein' },
    },
    {
      name: 'slug',
      label: 'Sous-domaine',
      type: 'text',
      required: true,
      unique: true,
      index: true,
      admin: {
        description:
          'Utilisé pour l’adresse : erstein → erstein.unalia.fr (minuscules, sans accents).',
      },
      validate: (v: unknown) =>
        typeof v === 'string' && /^[a-z0-9-]+$/.test(v)
          ? true
          : 'Minuscules, chiffres et tirets uniquement',
    },
    {
      type: 'row',
      fields: [
        { name: 'city', label: 'Ville', type: 'text', required: true },
        {
          name: 'status',
          label: 'Statut',
          type: 'select',
          required: true,
          defaultValue: 'creation',
          options: [
            { label: 'Actif', value: 'actif' },
            { label: 'En création', value: 'creation' },
          ],
        },
        { name: 'historic', label: 'Groupe historique', type: 'checkbox' },
      ],
    },
    { name: 'intro', label: 'Présentation courte', type: 'textarea' },
    { name: 'cover', label: 'Photo principale', type: 'upload', relationTo: 'media' },
    {
      name: 'place',
      label: 'Lieu de réunion',
      type: 'group',
      fields: [
        { name: 'name', label: 'Nom du lieu', type: 'text' },
        { name: 'address', label: 'Adresse', type: 'textarea' },
        { name: 'url', label: 'Site du lieu', type: 'text' },
      ],
    },
    {
      name: 'location',
      label: 'Position sur la carte',
      type: 'group',
      admin: { description: 'Coordonnées GPS de la ville, pour la carte des groupes.' },
      fields: [
        {
          type: 'row',
          fields: [
            { name: 'lat', label: 'Latitude', type: 'number' },
            { name: 'lng', label: 'Longitude', type: 'number' },
          ],
        },
      ],
    },
    {
      name: 'team',
      label: 'Animation du groupe',
      type: 'group',
      fields: [
        { name: 'referent', label: 'Référent', type: 'relationship', relationTo: 'experts' },
        { name: 'coReferent', label: 'Co-référent', type: 'relationship', relationTo: 'experts' },
      ],
    },
    {
      name: 'contact',
      label: 'Contact',
      type: 'group',
      fields: [
        { name: 'email', type: 'email' },
        { name: 'phone', label: 'Téléphone', type: 'text' },
      ],
    },
  ],
}
