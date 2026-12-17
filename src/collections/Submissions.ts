import type { CollectionConfig } from 'payload'
import { isLoggedIn, isNational } from '../access'

const TYPE_LABELS: Record<string, string> = {
  besoin: 'Besoin d’un dirigeant',
  candidature: 'Candidature expert',
  territoire: 'Proposition de territoire',
  contact: 'Message de contact',
  event: 'Inscription à un event',
}

const escHtml = (s: unknown): string =>
  String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')

/** Corps HTML de l'email de notification envoyé à la boîte centrale. */
function notificationHtml(doc: Record<string, unknown>): string {
  const rows: [string, unknown][] = [
    ['Sujet', doc.subject],
    ['Nom', doc.name],
    ['Email', doc.email],
    ['Téléphone', doc.phone],
    ['Entreprise', doc.company],
    ['Métier', doc.profession],
    ['Ville', doc.city],
    ['Message', doc.message],
  ]
  const trs = rows
    .filter(([, v]) => v)
    .map(
      ([k, v]) =>
        `<tr><td style="padding:4px 14px 4px 0;color:#645067;vertical-align:top"><strong>${k}</strong></td>` +
        `<td style="padding:4px 0">${escHtml(v).replace(/\n/g, '<br>')}</td></tr>`,
    )
    .join('')
  const label = TYPE_LABELS[String(doc.type)] || 'Demande'
  return (
    `<div style="font-family:system-ui,-apple-system,Arial,sans-serif;font-size:15px;color:#3a2140">` +
    `<h2 style="color:#3a2140;margin:0 0 16px">Nouvelle demande — ${escHtml(label)}</h2>` +
    `<table style="border-collapse:collapse">${trs}</table>` +
    `<p style="color:#645067;font-size:13px;margin-top:22px">Reçu via le site Unalia. ` +
    `Répondez directement à cet email pour recontacter la personne.</p></div>`
  )
}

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
    // Création publique fermée : les demandes du site passent par /forms
    // (route serveur qui valide le honeypot puis écrit via overrideAccess).
    create: isLoggedIn,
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
  hooks: {
    // À chaque nouvelle demande, notifier la boîte centrale (si configurée).
    afterChange: [
      async ({ doc, operation, req }) => {
        if (operation !== 'create') return
        const inbox = process.env.SUBMISSIONS_INBOX || process.env.EMAIL_FROM_ADDRESS
        if (!inbox) return
        const d = doc as Record<string, unknown>
        const label = TYPE_LABELS[String(d.type)] || 'Demande'
        try {
          await req.payload.sendEmail({
            to: inbox,
            replyTo: typeof d.email === 'string' ? d.email : undefined,
            subject: `[Unalia] ${label} — ${String(d.name ?? '').trim()}`.trim(),
            html: notificationHtml(d),
          })
        } catch (err) {
          req.payload.logger.error({ msg: 'Notification email (demande) échouée', err })
        }
      },
    ],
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
