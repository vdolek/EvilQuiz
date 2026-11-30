import { useLiveQuery } from 'dexie-react-hooks';
import { db } from '@/data/db';

/** Leaves a question out of the quiz, the practice test and the statistics. */
export async function excludeQuestion(questionId: string) {
  await db.exclusions.put({ questionId, excludedAt: Date.now() });
}

/** Returns an excluded question to the quiz, the practice test and the statistics. */
export async function restoreQuestion(questionId: string) {
  await db.exclusions.delete(questionId);
}

/** The ids of the excluded questions; undefined while loading. */
export function useExcluded() {
  return useLiveQuery(async () => new Set(await db.exclusions.toCollection().primaryKeys()));
}
