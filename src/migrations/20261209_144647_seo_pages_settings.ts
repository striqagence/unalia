import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "settings" ADD COLUMN "seo_pages_home_meta_title" varchar;
  ALTER TABLE "settings" ADD COLUMN "seo_pages_home_meta_description" varchar;
  ALTER TABLE "settings" ADD COLUMN "seo_pages_home_og_image_id" integer;
  ALTER TABLE "settings" ADD COLUMN "seo_pages_le_reseau_meta_title" varchar;
  ALTER TABLE "settings" ADD COLUMN "seo_pages_le_reseau_meta_description" varchar;
  ALTER TABLE "settings" ADD COLUMN "seo_pages_le_reseau_og_image_id" integer;
  ALTER TABLE "settings" ADD COLUMN "seo_pages_les_expertises_meta_title" varchar;
  ALTER TABLE "settings" ADD COLUMN "seo_pages_les_expertises_meta_description" varchar;
  ALTER TABLE "settings" ADD COLUMN "seo_pages_les_expertises_og_image_id" integer;
  ALTER TABLE "settings" ADD COLUMN "seo_pages_les_groupes_meta_title" varchar;
  ALTER TABLE "settings" ADD COLUMN "seo_pages_les_groupes_meta_description" varchar;
  ALTER TABLE "settings" ADD COLUMN "seo_pages_les_groupes_og_image_id" integer;
  ALTER TABLE "settings" ADD COLUMN "seo_pages_events_meta_title" varchar;
  ALTER TABLE "settings" ADD COLUMN "seo_pages_events_meta_description" varchar;
  ALTER TABLE "settings" ADD COLUMN "seo_pages_events_og_image_id" integer;
  ALTER TABLE "settings" ADD COLUMN "seo_pages_ressources_meta_title" varchar;
  ALTER TABLE "settings" ADD COLUMN "seo_pages_ressources_meta_description" varchar;
  ALTER TABLE "settings" ADD COLUMN "seo_pages_ressources_og_image_id" integer;
  ALTER TABLE "settings" ADD COLUMN "seo_pages_exposer_mon_besoin_meta_title" varchar;
  ALTER TABLE "settings" ADD COLUMN "seo_pages_exposer_mon_besoin_meta_description" varchar;
  ALTER TABLE "settings" ADD COLUMN "seo_pages_exposer_mon_besoin_og_image_id" integer;
  ALTER TABLE "settings" ADD COLUMN "seo_pages_devenir_referent_meta_title" varchar;
  ALTER TABLE "settings" ADD COLUMN "seo_pages_devenir_referent_meta_description" varchar;
  ALTER TABLE "settings" ADD COLUMN "seo_pages_devenir_referent_og_image_id" integer;
  ALTER TABLE "settings" ADD COLUMN "seo_pages_rejoindre_meta_title" varchar;
  ALTER TABLE "settings" ADD COLUMN "seo_pages_rejoindre_meta_description" varchar;
  ALTER TABLE "settings" ADD COLUMN "seo_pages_rejoindre_og_image_id" integer;
  ALTER TABLE "settings" ADD CONSTRAINT "settings_seo_pages_home_og_image_id_media_id_fk" FOREIGN KEY ("seo_pages_home_og_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "settings" ADD CONSTRAINT "settings_seo_pages_le_reseau_og_image_id_media_id_fk" FOREIGN KEY ("seo_pages_le_reseau_og_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "settings" ADD CONSTRAINT "settings_seo_pages_les_expertises_og_image_id_media_id_fk" FOREIGN KEY ("seo_pages_les_expertises_og_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "settings" ADD CONSTRAINT "settings_seo_pages_les_groupes_og_image_id_media_id_fk" FOREIGN KEY ("seo_pages_les_groupes_og_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "settings" ADD CONSTRAINT "settings_seo_pages_events_og_image_id_media_id_fk" FOREIGN KEY ("seo_pages_events_og_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "settings" ADD CONSTRAINT "settings_seo_pages_ressources_og_image_id_media_id_fk" FOREIGN KEY ("seo_pages_ressources_og_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "settings" ADD CONSTRAINT "settings_seo_pages_exposer_mon_besoin_og_image_id_media_id_fk" FOREIGN KEY ("seo_pages_exposer_mon_besoin_og_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "settings" ADD CONSTRAINT "settings_seo_pages_devenir_referent_og_image_id_media_id_fk" FOREIGN KEY ("seo_pages_devenir_referent_og_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "settings" ADD CONSTRAINT "settings_seo_pages_rejoindre_og_image_id_media_id_fk" FOREIGN KEY ("seo_pages_rejoindre_og_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "settings_seo_pages_home_seo_pages_home_og_image_idx" ON "settings" USING btree ("seo_pages_home_og_image_id");
  CREATE INDEX "settings_seo_pages_le_reseau_seo_pages_le_reseau_og_imag_idx" ON "settings" USING btree ("seo_pages_le_reseau_og_image_id");
  CREATE INDEX "settings_seo_pages_les_expertises_seo_pages_les_expertis_idx" ON "settings" USING btree ("seo_pages_les_expertises_og_image_id");
  CREATE INDEX "settings_seo_pages_les_groupes_seo_pages_les_groupes_og__idx" ON "settings" USING btree ("seo_pages_les_groupes_og_image_id");
  CREATE INDEX "settings_seo_pages_events_seo_pages_events_og_image_idx" ON "settings" USING btree ("seo_pages_events_og_image_id");
  CREATE INDEX "settings_seo_pages_ressources_seo_pages_ressources_og_im_idx" ON "settings" USING btree ("seo_pages_ressources_og_image_id");
  CREATE INDEX "settings_seo_pages_exposer_mon_besoin_seo_pages_exposer__idx" ON "settings" USING btree ("seo_pages_exposer_mon_besoin_og_image_id");
  CREATE INDEX "settings_seo_pages_devenir_referent_seo_pages_devenir_re_idx" ON "settings" USING btree ("seo_pages_devenir_referent_og_image_id");
  CREATE INDEX "settings_seo_pages_rejoindre_seo_pages_rejoindre_og_imag_idx" ON "settings" USING btree ("seo_pages_rejoindre_og_image_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "settings" DROP CONSTRAINT "settings_seo_pages_home_og_image_id_media_id_fk";
  
  ALTER TABLE "settings" DROP CONSTRAINT "settings_seo_pages_le_reseau_og_image_id_media_id_fk";
  
  ALTER TABLE "settings" DROP CONSTRAINT "settings_seo_pages_les_expertises_og_image_id_media_id_fk";
  
  ALTER TABLE "settings" DROP CONSTRAINT "settings_seo_pages_les_groupes_og_image_id_media_id_fk";
  
  ALTER TABLE "settings" DROP CONSTRAINT "settings_seo_pages_events_og_image_id_media_id_fk";
  
  ALTER TABLE "settings" DROP CONSTRAINT "settings_seo_pages_ressources_og_image_id_media_id_fk";
  
  ALTER TABLE "settings" DROP CONSTRAINT "settings_seo_pages_exposer_mon_besoin_og_image_id_media_id_fk";
  
  ALTER TABLE "settings" DROP CONSTRAINT "settings_seo_pages_devenir_referent_og_image_id_media_id_fk";
  
  ALTER TABLE "settings" DROP CONSTRAINT "settings_seo_pages_rejoindre_og_image_id_media_id_fk";
  
  DROP INDEX "settings_seo_pages_home_seo_pages_home_og_image_idx";
  DROP INDEX "settings_seo_pages_le_reseau_seo_pages_le_reseau_og_imag_idx";
  DROP INDEX "settings_seo_pages_les_expertises_seo_pages_les_expertis_idx";
  DROP INDEX "settings_seo_pages_les_groupes_seo_pages_les_groupes_og__idx";
  DROP INDEX "settings_seo_pages_events_seo_pages_events_og_image_idx";
  DROP INDEX "settings_seo_pages_ressources_seo_pages_ressources_og_im_idx";
  DROP INDEX "settings_seo_pages_exposer_mon_besoin_seo_pages_exposer__idx";
  DROP INDEX "settings_seo_pages_devenir_referent_seo_pages_devenir_re_idx";
  DROP INDEX "settings_seo_pages_rejoindre_seo_pages_rejoindre_og_imag_idx";
  ALTER TABLE "settings" DROP COLUMN "seo_pages_home_meta_title";
  ALTER TABLE "settings" DROP COLUMN "seo_pages_home_meta_description";
  ALTER TABLE "settings" DROP COLUMN "seo_pages_home_og_image_id";
  ALTER TABLE "settings" DROP COLUMN "seo_pages_le_reseau_meta_title";
  ALTER TABLE "settings" DROP COLUMN "seo_pages_le_reseau_meta_description";
  ALTER TABLE "settings" DROP COLUMN "seo_pages_le_reseau_og_image_id";
  ALTER TABLE "settings" DROP COLUMN "seo_pages_les_expertises_meta_title";
  ALTER TABLE "settings" DROP COLUMN "seo_pages_les_expertises_meta_description";
  ALTER TABLE "settings" DROP COLUMN "seo_pages_les_expertises_og_image_id";
  ALTER TABLE "settings" DROP COLUMN "seo_pages_les_groupes_meta_title";
  ALTER TABLE "settings" DROP COLUMN "seo_pages_les_groupes_meta_description";
  ALTER TABLE "settings" DROP COLUMN "seo_pages_les_groupes_og_image_id";
  ALTER TABLE "settings" DROP COLUMN "seo_pages_events_meta_title";
  ALTER TABLE "settings" DROP COLUMN "seo_pages_events_meta_description";
  ALTER TABLE "settings" DROP COLUMN "seo_pages_events_og_image_id";
  ALTER TABLE "settings" DROP COLUMN "seo_pages_ressources_meta_title";
  ALTER TABLE "settings" DROP COLUMN "seo_pages_ressources_meta_description";
  ALTER TABLE "settings" DROP COLUMN "seo_pages_ressources_og_image_id";
  ALTER TABLE "settings" DROP COLUMN "seo_pages_exposer_mon_besoin_meta_title";
  ALTER TABLE "settings" DROP COLUMN "seo_pages_exposer_mon_besoin_meta_description";
  ALTER TABLE "settings" DROP COLUMN "seo_pages_exposer_mon_besoin_og_image_id";
  ALTER TABLE "settings" DROP COLUMN "seo_pages_devenir_referent_meta_title";
  ALTER TABLE "settings" DROP COLUMN "seo_pages_devenir_referent_meta_description";
  ALTER TABLE "settings" DROP COLUMN "seo_pages_devenir_referent_og_image_id";
  ALTER TABLE "settings" DROP COLUMN "seo_pages_rejoindre_meta_title";
  ALTER TABLE "settings" DROP COLUMN "seo_pages_rejoindre_meta_description";
  ALTER TABLE "settings" DROP COLUMN "seo_pages_rejoindre_og_image_id";`)
}
