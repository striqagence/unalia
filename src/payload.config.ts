import { postgresAdapter } from '@payloadcms/db-postgres'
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
  secret: process.env.PAYLOAD_SECRET || '',
  typescript: { outputFile: path.resolve(dirname, 'payload-types.ts') },
  db: postgresAdapter({
    pool: { connectionString: process.env.DATABASE_URL || '' },
  }),
  sharp,
  plugins: [],
})
