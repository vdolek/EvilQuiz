import { useLiveQuery } from 'dexie-react-hooks';
import { db } from '@/data/db';

/** Marks a question as hard, or with `hard` false removes the mark. */
export async function markHard(questionId: string, hard: boolean) {
  if (hard) {
    await db.hardQuestions.put({ questionId, markedAt: Date.now() });
  } else {
    await db.hardQuestions.delete(questionId);
  }
}

/** The ids of the questions marked as hard; undefined while loading. */
export function useHard() {
  return useLiveQuery(async () => new Set(await db.hardQuestions.toCollection().primaryKeys()));
}
