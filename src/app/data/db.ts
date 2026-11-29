import { Dexie, type EntityTable } from 'dexie';

/** One answer to a question; `chosen` indexes the options in their original order. */
export interface Answer {
  id: number;
  questionId: string;
  chosen: number;
  correct: boolean;
  mode: 'quiz' | 'test';
  answeredAt: number;
}

// Each schema change is a new version() call; a released version is never edited.
export class EvilQuizDb extends Dexie {
  answers!: EntityTable<Answer, 'id'>;

  constructor() {
    super('evilquiz');
    this.version(1).stores({});
    this.version(2).stores({ answers: '++id, questionId, answeredAt' });
    this.on('ready', () => {
      if ('storage' in navigator) {
        void navigator.storage.persist();
      }
    });
  }
}

export const db = new EvilQuizDb();
