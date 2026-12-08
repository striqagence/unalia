import * as migration_20261207_161559_initial from './20261207_161559_initial';
import * as migration_20261208_100030_legal_settings from './20261208_100030_legal_settings';
import * as migration_20261208_101423_media_s3_objectkey from './20261208_101423_media_s3_objectkey';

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
    name: '20261208_101423_media_s3_objectkey'
  },
];
