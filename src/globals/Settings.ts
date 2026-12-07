import type { GlobalConfig } from 'payload'
import { anyone, isNationalAccess } from '../access'

export const Settings: GlobalConfig = {
  slug: 'settings',
  label: 'Réglages du site',
  admin: { group: 'Administration' },
  access: { read: anyone, update: isNationalAccess },
  fields: [
    {
      name: 'banner',
      label: 'Bandeau du haut (site national)',
      type: 'group',
      fields: [
        { name: 'enabled', label: 'Afficher', type: 'checkbox', defaultValue: true },
        { name: 'title', label: 'Titre', type: 'text', defaultValue: 'Unalia · réseau national' },
        { name: 'text', label: 'Texte', type: 'text' },
        { name: 'linkLabel', label: 'Libellé du lien', type: 'text' },
        { name: 'linkUrl', label: 'Lien', type: 'text' },
      ],
    },
    {
      name: 'contact',
      label: 'Contact national',
      type: 'group',
      fields: [
        { name: 'email', type: 'email' },
        { name: 'phone', label: 'Téléphone', type: 'text' },
        { name: 'linkedin', label: 'LinkedIn', type: 'text' },
      ],
    },
    {
      name: 'nationalTeam',
      label: 'Équipe nationale',
      type: 'array',
      fields: [
        { name: 'name', label: 'Nom', type: 'text', required: true },
        { name: 'role', label: 'Rôle', type: 'text', required: true },
        { name: 'description', type: 'textarea' },
        { name: 'photo', type: 'upload', relationTo: 'media' },
      ],
    },
  ],
}
