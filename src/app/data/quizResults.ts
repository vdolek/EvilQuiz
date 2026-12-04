import { useLiveQuery } from 'dexie-react-hooks';
import { db, type QuizResult } from '@/data/db';

/** Stores an ended quiz and forgets the quiz in progress, at once. Resolves to the id of the stored result. */
export async function finishQuiz(result: Omit<QuizResult, 'id'>) {
  return db.transaction('rw', db.quizResults, db.runningQuizzes, async () => {
    await db.runningQuizzes.delete('running');
    return db.quizResults.add(result);
  });
}

/** Every quiz result, newest first; undefined while loading. */
export function useQuizResults() {
  return useLiveQuery(() => db.quizResults.orderBy('endedAt').reverse().toArray());
}

/** One quiz result by the id in its URL, null where there is none; undefined while loading. */
export function useQuizResult(id: string) {
  return useLiveQuery(async () => (/^\d+$/.test(id) ? ((await db.quizResults.get(Number(id))) ?? null) : null), [id]);
}
