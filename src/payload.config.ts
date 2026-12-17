import { postgresAdapter } from '@payloadcms/db-postgres'
import { s3Storage } from '@payloadcms/storage-s3'
import { resendAdapter } from '@payloadcms/email-resend'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import path from 'path'
import { buildConfig } from 'payload'
import { fr } from '@payloadcms/translations/languages/fr'
import { fileURLToPath } from 'url'
import sharp from 'sharp'

import { Users } from './collections/Users'
import { Media } from './collections/Media'
import { Groups } from './collections/Groups'
import { Families } from './collections/Families'
import { Professions } from './collections/Professions'
import { Experts } from './collections/Experts'
import { Events } from './collections/Events'
import { Articles } from './collections/Articles'
import { Faqs } from './collections/Faqs'
import { Submissions } from './collections/Submissions'
import { Settings } from './globals/Settings'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

// Stockage des médias : disque local en développement, et stockage objet
// compatible S3 (ex. Supabase Storage) en production dès que les variables
// S3_* sont renseignées — indispensable sur Vercel, dont le disque est
// éphémère. Sans ces variables, Payload retombe sur le disque local.
const s3 = {
  bucket: process.env.S3_BUCKET,
  endpoint: process.env.S3_ENDPOINT,
  region: process.env.S3_REGION,
  accessKeyId: process.env.S3_ACCESS_KEY_ID,
  secretAccessKey: process.env.S3_SECRET_ACCESS_KEY,
}
const s3Enabled = Boolean(
  s3.bucket && s3.endpoint && s3.region && s3.accessKeyId && s3.secretAccessKey,
)

export default buildConfig({
  serverURL: process.env.NEXT_PUBLIC_SERVER_URL || '',
  admin: {
    user: Users.slug,
    meta: { titleSuffix: ' · Unalia' },
    components: {
      graphics: { Logo: '@/components/admin/Logo', Icon: '@/components/admin/Icon' },
    },
    importMap: { baseDir: path.resolve(dirname) },
  },
  i18n: { supportedLanguages: { fr }, fallbackLanguage: 'fr' },
  collections: [
    Groups,
    Experts,
    Families,
    Professions,
    Events,
    Articles,
    Faqs,
    Submissions,
    Media,
    Users,
  ],
  globals: [Settings],
  editor: lexicalEditor(),
  // Email transactionnel via Resend. Tant que RESEND_API_KEY n'est pas défini,
  // Payload reste en mode « console » (les mails sont seulement journalisés).
  email: process.env.RESEND_API_KEY
    ? resendAdapter({
        defaultFromAddress: process.env.EMAIL_FROM_ADDRESS || 'notifications@unalia.fr',
        defaultFromName: process.env.EMAIL_FROM_NAME || 'Unalia',
        apiKey: process.env.RESEND_API_KEY,
      })
    : undefined,
  secret: process.env.PAYLOAD_SECRET || '',
  typescript: { outputFile: path.resolve(dirname, 'payload-types.ts') },
  db: postgresAdapter({
    pool: { connectionString: process.env.DATABASE_URL || '' },
  }),
  sharp,
  plugins: s3Enabled
    ? [
        s3Storage({
          collections: { media: true },
          bucket: s3.bucket!,
          config: {
            endpoint: s3.endpoint!,
            region: s3.region!,
            credentials: {
              accessKeyId: s3.accessKeyId!,
              secretAccessKey: s3.secretAccessKey!,
            },
            // Requis pour Supabase Storage / MinIO (URL en « path-style »).
            forcePathStyle: true,
          },
        }),
      ]
    : [],
})
