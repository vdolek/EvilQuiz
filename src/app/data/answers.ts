import { useLiveQuery } from 'dexie-react-hooks';
import { db, type Answer } from '@/data/db';

/** Stores answers given at one moment. */
export async function addAnswers(answers: Omit<Answer, 'id' | 'answeredAt'>[]) {
  const answeredAt = Date.now();
  await db.answers.bulkAdd(answers.map((answer) => ({ ...answer, answeredAt })));
}

/** Deletes every stored answer. */
export async function deleteAnswers() {
  await db.answers.clear();
}

/** Every answer, newest first; undefined while loading. */
export function useAnswers() {
  return useLiveQuery(() => db.answers.orderBy('answeredAt').reverse().toArray());
}

/** The answers to one question, newest first; undefined while loading. */
export function useQuestionAnswers(questionId: string) {
  return useLiveQuery(
    () => db.answers.where('questionId').equals(questionId).reverse().sortBy('answeredAt'),
    [questionId],
  );
}

/** The last answer to each answered question, by question id; undefined while loading. */
export function useLastAnswers() {
  return useLiveQuery(async () => {
    const last = new Map<string, Answer>();
    for (const answer of await db.answers.orderBy('answeredAt').toArray()) {
      last.set(answer.questionId, answer);
    }
    return last;
  });
}
