import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "settings" ADD COLUMN "legal_company_name" varchar;
  ALTER TABLE "settings" ADD COLUMN "legal_legal_form" varchar;
  ALTER TABLE "settings" ADD COLUMN "legal_capital" varchar;
  ALTER TABLE "settings" ADD COLUMN "legal_address" varchar;
  ALTER TABLE "settings" ADD COLUMN "legal_rcs_city" varchar;
  ALTER TABLE "settings" ADD COLUMN "legal_rcs_number" varchar;
  ALTER TABLE "settings" ADD COLUMN "legal_publisher" varchar;
  ALTER TABLE "settings" ADD COLUMN "legal_host" varchar;
  ALTER TABLE "settings" ADD COLUMN "legal_host_address" varchar;
  ALTER TABLE "settings" ADD COLUMN "legal_host_phone" varchar;
  ALTER TABLE "settings" ADD COLUMN "legal_data_email" varchar;
  ALTER TABLE "settings" ADD COLUMN "legal_cookies" varchar;`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "settings" DROP COLUMN "legal_company_name";
  ALTER TABLE "settings" DROP COLUMN "legal_legal_form";
  ALTER TABLE "settings" DROP COLUMN "legal_capital";
  ALTER TABLE "settings" DROP COLUMN "legal_address";
  ALTER TABLE "settings" DROP COLUMN "legal_rcs_city";
  ALTER TABLE "settings" DROP COLUMN "legal_rcs_number";
  ALTER TABLE "settings" DROP COLUMN "legal_publisher";
  ALTER TABLE "settings" DROP COLUMN "legal_host";
  ALTER TABLE "settings" DROP COLUMN "legal_host_address";
  ALTER TABLE "settings" DROP COLUMN "legal_host_phone";
  ALTER TABLE "settings" DROP COLUMN "legal_data_email";
  ALTER TABLE "settings" DROP COLUMN "legal_cookies";`)
}
