import * as migration_20261207_161559_initial from './20261207_161559_initial';
import * as migration_20261208_100030_legal_settings from './20261208_100030_legal_settings';

export const migrations = [
  {
    up: migration_20261207_161559_initial.up,
    down: migration_20261207_161559_initial.down,
    name: '20261207_161559_initial',
  },
  {
    up: migration_20261208_100030_legal_settings.up,
    down: migration_20261208_100030_legal_settings.down,
    name: '20261208_100030_legal_settings'
  },
];
