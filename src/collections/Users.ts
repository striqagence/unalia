import type { CollectionConfig } from 'payload'
import { isAdmin, isNational } from '../access'

export const Users: CollectionConfig = {
  slug: 'users',
  labels: { singular: 'Utilisateur', plural: 'Utilisateurs' },
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'email', 'role', 'group'],
    group: '⚙️ Administration',
    description: 'Les comptes qui accèdent au back-office (équipe nationale et référents).',
  },
  auth: true,
  access: {
    read: ({ req: { user } }) => {
      if (!user) return false
      if (isNational(user as never)) return true
      return { id: { equals: user.id } }
    },
    create: isAdmin,
    delete: isAdmin,
    update: ({ req: { user } }) => {
      if (!user) return false
      if (isNational(user as never)) return true
      return { id: { equals: user.id } }
    },
  },
  fields: [
    { name: 'name', label: 'Prénom et nom', type: 'text', required: true },
    {
      name: 'role',
      label: 'Rôle',
      type: 'select',
      required: true,
      defaultValue: 'referent',
      saveToJWT: true,
      access: { update: ({ req: { user } }) => (user as { role?: string })?.role === 'admin' },
      options: [
        { label: 'Administrateur', value: 'admin' },
        { label: 'Coordination nationale', value: 'coordination' },
        { label: 'Référent de groupe', value: 'referent' },
      ],
    },
    {
      name: 'group',
      label: 'Groupe géré',
      type: 'relationship',
      relationTo: 'groups',
      saveToJWT: true,
      admin: {
        condition: (data) => data?.role === 'referent',
        description: 'Le référent ne peut modifier que les contenus de ce groupe.',
      },
      access: { update: ({ req: { user } }) => isNational(user as never) },
    },
  ],
}
