import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "experts" ADD COLUMN IF NOT EXISTS "experience" varchar;
   ALTER TABLE "experts" ADD COLUMN IF NOT EXISTS "expertise" varchar;`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "experts" DROP COLUMN IF EXISTS "experience";
   ALTER TABLE "experts" DROP COLUMN IF EXISTS "expertise";`)
}
