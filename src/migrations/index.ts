import * as migration_20261222_221825 from './20261222_221825';
import * as migration_20261222_225345 from './20261222_225345';

export const migrations = [
  {
    up: migration_20261222_221825.up,
    down: migration_20261222_221825.down,
    name: '20261222_221825',
  },
  {
    up: migration_20261222_225345.up,
    down: migration_20261222_225345.down,
    name: '20261222_225345'
  },
];
