import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TABLE IF NOT EXISTS "articles_key_points" (
     "_order" integer NOT NULL,
     "_parent_id" integer NOT NULL,
     "id" varchar PRIMARY KEY NOT NULL,
     "point" varchar
   );

   CREATE TABLE IF NOT EXISTS "articles_faq" (
     "_order" integer NOT NULL,
     "_parent_id" integer NOT NULL,
     "id" varchar PRIMARY KEY NOT NULL,
     "question" varchar,
     "answer" varchar
   );

   DO $$ BEGIN
     ALTER TABLE "articles_key_points" ADD CONSTRAINT "articles_key_points_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."articles"("id") ON DELETE cascade ON UPDATE no action;
   EXCEPTION WHEN duplicate_object THEN null; END $$;

   DO $$ BEGIN
     ALTER TABLE "articles_faq" ADD CONSTRAINT "articles_faq_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."articles"("id") ON DELETE cascade ON UPDATE no action;
   EXCEPTION WHEN duplicate_object THEN null; END $$;

   CREATE INDEX IF NOT EXISTS "articles_key_points_order_idx" ON "articles_key_points" USING btree ("_order");
   CREATE INDEX IF NOT EXISTS "articles_key_points_parent_id_idx" ON "articles_key_points" USING btree ("_parent_id");
   CREATE INDEX IF NOT EXISTS "articles_faq_order_idx" ON "articles_faq" USING btree ("_order");
   CREATE INDEX IF NOT EXISTS "articles_faq_parent_id_idx" ON "articles_faq" USING btree ("_parent_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE IF EXISTS "articles_key_points" CASCADE;
   DROP TABLE IF EXISTS "articles_faq" CASCADE;`)
}
