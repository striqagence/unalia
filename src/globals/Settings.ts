import type { GlobalConfig } from 'payload'
import { anyone, isNationalAccess } from '../access'
import { seoFields } from '../fields/seo'

/** Pages statiques du site national dont le SEO est éditable (nom de champ → libellé). */
const SEO_PAGES: { name: string; label: string }[] = [
  { name: 'home', label: 'Accueil' },
  { name: 'leReseau', label: 'Le réseau' },
  { name: 'lesExpertises', label: 'Les expertises' },
  { name: 'lesGroupes', label: 'Les groupes' },
  { name: 'events', label: 'Events (liste)' },
  { name: 'ressources', label: 'Ressources (liste)' },
  { name: 'exposerMonBesoin', label: 'Exposer mon besoin' },
  { name: 'devenirReferent', label: 'Devenir référent' },
  { name: 'rejoindre', label: 'Rejoindre' },
]

export const Settings: GlobalConfig = {
  slug: 'settings',
  label: 'Réglages du site',
  admin: { group: '⚙️ Administration' },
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
      name: 'seoPages',
      label: 'SEO des pages',
      type: 'group',
      admin: {
        description:
          'Titre, description et image de partage de chaque page du site national. Laissé vide, un texte par défaut (déjà optimisé) est utilisé.',
      },
      fields: SEO_PAGES.map((p) => ({
        name: p.name,
        label: p.label,
        type: 'group' as const,
        admin: { description: `Page « ${p.label} »` },
        fields: seoFields(),
      })),
    },
    {
      name: 'legal',
      label: 'Mentions légales',
      type: 'group',
      admin: { description: 'Informations légales affichées sur la page Mentions légales.' },
      fields: [
        { name: 'companyName', label: 'Raison sociale', type: 'text' },
        { name: 'legalForm', label: 'Forme juridique', type: 'text' },
        { name: 'capital', label: 'Capital social (€)', type: 'text' },
        { name: 'address', label: 'Siège social', type: 'text' },
        { name: 'rcsCity', label: 'RCS — ville', type: 'text' },
        { name: 'rcsNumber', label: 'RCS — numéro', type: 'text' },
        { name: 'publisher', label: 'Directeur de la publication', type: 'text' },
        { name: 'host', label: 'Hébergeur', type: 'text' },
        { name: 'hostAddress', label: 'Adresse de l’hébergeur', type: 'text' },
        { name: 'hostPhone', label: 'Téléphone de l’hébergeur', type: 'text' },
        { name: 'dataEmail', label: 'Email de contact (données personnelles)', type: 'email' },
        { name: 'cookies', label: 'Politique cookies', type: 'textarea' },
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
