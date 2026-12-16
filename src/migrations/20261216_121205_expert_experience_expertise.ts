import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "experts" ADD COLUMN "experience" varchar;
   ALTER TABLE "experts" ADD COLUMN "expertise" varchar;`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "experts" DROP COLUMN "experience";
   ALTER TABLE "experts" DROP COLUMN "expertise";`)
}
