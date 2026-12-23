import * as migration_20261222_221825 from './20261222_221825';
import * as migration_20261222_225345 from './20261222_225345';
import * as migration_20261222_230249 from './20261222_230249';
import * as migration_20261222_232637 from './20261222_232637';
import * as migration_20261223_003840 from './20261223_003840';
import * as migration_20261223_003921 from './20261223_003921';

export const migrations = [
  {
    up: migration_20261222_221825.up,
    down: migration_20261222_221825.down,
    name: '20261222_221825',
  },
  {
    up: migration_20261222_225345.up,
    down: migration_20261222_225345.down,
    name: '20261222_225345',
  },
  {
    up: migration_20261222_230249.up,
    down: migration_20261222_230249.down,
    name: '20261222_230249',
  },
  {
    up: migration_20261222_232637.up,
    down: migration_20261222_232637.down,
    name: '20261222_232637',
  },
  {
    up: migration_20261223_003840.up,
    down: migration_20261223_003840.down,
    name: '20261223_003840',
  },
  {
    up: migration_20261223_003921.up,
    down: migration_20261223_003921.down,
    name: '20261223_003921'
  },
];
