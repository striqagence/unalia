import type { CollectionConfig } from 'payload'
import { anyone, isNational } from '../access'

/** Toutes les demandes envoyées depuis le site (besoins, candidatures, territoires, contact) */
export const Submissions: CollectionConfig = {
  slug: 'submissions',
  labels: { singular: 'Demande reçue', plural: 'Demandes reçues' },
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['type', 'name', 'city', 'group', 'createdAt', 'status'],
    group: '✉️ Demandes',
    description: 'Les demandes reçues via les formulaires du site (besoin, candidature, territoire).',
  },
  defaultSort: '-createdAt',
  access: {
    create: anyone,
    read: ({ req: { user } }) => {
      if (!user) return false
      if (isNational(user as never)) return true
      const g = (user as { group?: unknown }).group
      return g
        ? { group: { equals: typeof g === 'object' ? (g as { id: unknown }).id : g } }
        : false
    },
    update: ({ req: { user } }) => Boolean(user),
    delete: ({ req: { user } }) => isNational(user as never),
  },
  fields: [
    {
      name: 'type',
      type: 'select',
      required: true,
      options: [
        { label: 'Besoin d’un dirigeant', value: 'besoin' },
        { label: 'Candidature expert', value: 'candidature' },
        { label: 'Proposition de territoire', value: 'territoire' },
        { label: 'Message de contact', value: 'contact' },
        { label: 'Inscription à un event', value: 'event' },
      ],
    },
    {
      name: 'status',
      label: 'Suivi',
      type: 'select',
      defaultValue: 'nouveau',
      options: [
        { label: 'Nouveau', value: 'nouveau' },
        { label: 'En cours', value: 'encours' },
        { label: 'Traité', value: 'traite' },
      ],
    },
    { name: 'group', label: 'Groupe concerné', type: 'relationship', relationTo: 'groups' },
    {
      name: 'event',
      label: 'Event',
      type: 'relationship',
      relationTo: 'events',
      admin: { condition: (d) => d?.type === 'event' },
    },
    { name: 'subject', label: 'Sujet', type: 'text' },
    { name: 'name', label: 'Prénom et nom', type: 'text', required: true },
    { name: 'email', type: 'email', required: true },
    { name: 'phone', label: 'Téléphone', type: 'text' },
    { name: 'company', label: 'Entreprise / structure', type: 'text' },
    { name: 'profession', label: 'Métier', type: 'text' },
    { name: 'city', label: 'Ville', type: 'text' },
    { name: 'message', type: 'textarea' },
    { name: 'consent', label: 'Consentement RGPD', type: 'checkbox', required: true },
  ],
}
