import { useLiveQuery } from 'dexie-react-hooks';
import { db, type RunningQuiz } from '@/data/db';

/** The quiz in progress, null without one; undefined while loading. */
export function useRunningQuiz() {
  return useLiveQuery(async () => (await db.runningQuizzes.get('running')) ?? null);
}

/** Keeps a new quiz in progress across reloads and leaving the page, replacing any other. */
export async function startRunningQuiz(quiz: Omit<RunningQuiz, 'id'>) {
  await db.runningQuizzes.put({ ...quiz, id: 'running' });
}

/** Saves a change of the quiz in progress, unless it was ended or replaced meanwhile. */
export async function saveRunningQuiz(quiz: Omit<RunningQuiz, 'id'>) {
  await db.transaction('rw', db.runningQuizzes, async () => {
    if ((await db.runningQuizzes.get('running'))?.startedAt === quiz.startedAt) {
      await db.runningQuizzes.put({ ...quiz, id: 'running' });
    }
  });
}

/** Forgets the quiz in progress. */
export async function deleteRunningQuiz() {
  await db.runningQuizzes.delete('running');
}
