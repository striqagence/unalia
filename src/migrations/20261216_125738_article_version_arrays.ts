import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

// Tables de version des champs tableau keyPoints/faq (la collection Articles a
// les brouillons activés). Complète la migration précédente, qui n'avait créé
// que les tables principales.
export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TABLE IF NOT EXISTS "_articles_v_version_key_points" (
     "_order" integer NOT NULL,
     "_parent_id" integer NOT NULL,
     "id" serial PRIMARY KEY NOT NULL,
     "point" varchar,
     "_uuid" varchar
   );

   CREATE TABLE IF NOT EXISTS "_articles_v_version_faq" (
     "_order" integer NOT NULL,
     "_parent_id" integer NOT NULL,
     "id" serial PRIMARY KEY NOT NULL,
     "question" varchar,
     "answer" varchar,
     "_uuid" varchar
   );

   DO $$ BEGIN
     ALTER TABLE "_articles_v_version_key_points" ADD CONSTRAINT "_articles_v_version_key_points_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_articles_v"("id") ON DELETE cascade ON UPDATE no action;
   EXCEPTION WHEN duplicate_object THEN null; END $$;

   DO $$ BEGIN
     ALTER TABLE "_articles_v_version_faq" ADD CONSTRAINT "_articles_v_version_faq_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_articles_v"("id") ON DELETE cascade ON UPDATE no action;
   EXCEPTION WHEN duplicate_object THEN null; END $$;

   CREATE INDEX IF NOT EXISTS "_articles_v_version_key_points_order_idx" ON "_articles_v_version_key_points" USING btree ("_order");
   CREATE INDEX IF NOT EXISTS "_articles_v_version_key_points_parent_id_idx" ON "_articles_v_version_key_points" USING btree ("_parent_id");
   CREATE INDEX IF NOT EXISTS "_articles_v_version_faq_order_idx" ON "_articles_v_version_faq" USING btree ("_order");
   CREATE INDEX IF NOT EXISTS "_articles_v_version_faq_parent_id_idx" ON "_articles_v_version_faq" USING btree ("_parent_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE IF EXISTS "_articles_v_version_key_points" CASCADE;
   DROP TABLE IF EXISTS "_articles_v_version_faq" CASCADE;`)
}
