import * as migration_20261207_161559_initial from './20261207_161559_initial';
import * as migration_20261208_100030_legal_settings from './20261208_100030_legal_settings';
import * as migration_20261208_101423_media_s3_objectkey from './20261208_101423_media_s3_objectkey';
import * as migration_20261209_125719_seo_fields from './20261209_125719_seo_fields';
import * as migration_20261209_144647_seo_pages_settings from './20261209_144647_seo_pages_settings';
import * as migration_20261216_091522_role_expert from './20261216_091522_role_expert';
import * as migration_20261216_094604_photo_url_expert from './20261216_094604_photo_url_expert';
import * as migration_20261216_121205_expert_experience_expertise from './20261216_121205_expert_experience_expertise';
import * as migration_20261216_124405_article_key_points_faq from './20261216_124405_article_key_points_faq';
import * as migration_20261216_125738_article_version_arrays from './20261216_125738_article_version_arrays';

export const migrations = [
  {
    up: migration_20261207_161559_initial.up,
    down: migration_20261207_161559_initial.down,
    name: '20261207_161559_initial',
  },
  {
    up: migration_20261208_100030_legal_settings.up,
    down: migration_20261208_100030_legal_settings.down,
    name: '20261208_100030_legal_settings',
  },
  {
    up: migration_20261208_101423_media_s3_objectkey.up,
    down: migration_20261208_101423_media_s3_objectkey.down,
    name: '20261208_101423_media_s3_objectkey',
  },
  {
    up: migration_20261209_125719_seo_fields.up,
    down: migration_20261209_125719_seo_fields.down,
    name: '20261209_125719_seo_fields',
  },
  {
    up: migration_20261209_144647_seo_pages_settings.up,
    down: migration_20261209_144647_seo_pages_settings.down,
    name: '20261209_144647_seo_pages_settings',
  },
  {
    up: migration_20261216_091522_role_expert.up,
    down: migration_20261216_091522_role_expert.down,
    name: '20261216_091522_role_expert',
  },
  {
    up: migration_20261216_094604_photo_url_expert.up,
    down: migration_20261216_094604_photo_url_expert.down,
    name: '20261216_094604_photo_url_expert'
  },
  {
    up: migration_20261216_121205_expert_experience_expertise.up,
    down: migration_20261216_121205_expert_experience_expertise.down,
    name: '20261216_121205_expert_experience_expertise',
  },
  {
    up: migration_20261216_124405_article_key_points_faq.up,
    down: migration_20261216_124405_article_key_points_faq.down,
    name: '20261216_124405_article_key_points_faq',
  },
  {
    up: migration_20261216_125738_article_version_arrays.up,
    down: migration_20261216_125738_article_version_arrays.down,
    name: '20261216_125738_article_version_arrays',
  },
];
