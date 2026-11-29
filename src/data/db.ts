import { Dexie } from 'dexie';

// Each schema change is a new version() call; a released version is never edited.
export class EvilQuizDb extends Dexie {
  constructor() {
    super('evilquiz');
    this.version(1).stores({});
    this.on('ready', () => {
      if ('storage' in navigator) {
        void navigator.storage.persist();
      }
    });
  }
}

export const db = new EvilQuizDb();
