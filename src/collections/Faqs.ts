import type { CollectionConfig } from 'payload'
import { anyone, isNationalAccess } from '../access'

/** Questions fréquentes, rangées par page / cible */
export const Faqs: CollectionConfig = {
  slug: 'faqs',
  labels: { singular: 'Question fréquente', plural: 'Questions fréquentes' },
  admin: {
    useAsTitle: 'question',
    defaultColumns: ['question', 'pages', 'order'],
    group: '📰 Contenus',
    description: 'Les questions fréquentes, affichées par page (réseau, expertises, groupe…).',
  },
  defaultSort: 'order',
  access: {
    read: anyone,
    create: isNationalAccess,
    update: isNationalAccess,
    delete: isNationalAccess,
  },
  fields: [
    { name: 'question', type: 'text', required: true },
    { name: 'answer', label: 'Réponse', type: 'textarea', required: true },
    {
      name: 'pages',
      label: 'Afficher sur',
      type: 'select',
      hasMany: true,
      required: true,
      options: [
        { label: 'Le réseau (experts, référents)', value: 'reseau' },
        { label: 'Les expertises (dirigeants)', value: 'expertises' },
        { label: 'Les groupes', value: 'groupes' },
        { label: 'Site d’un groupe', value: 'groupe' },
        { label: 'Events', value: 'events' },
        { label: 'Exposer mon besoin', value: 'besoin' },
        { label: 'Rejoindre un groupe', value: 'rejoindre' },
        { label: 'Devenir référent', value: 'referent' },
      ],
    },
    { name: 'order', label: 'Ordre', type: 'number', defaultValue: 0 },
  ],
}
