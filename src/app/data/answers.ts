import { useLiveQuery } from 'dexie-react-hooks';
import { categories, questions, type Category } from '@/content/content';
import { db, type Answer } from '@/data/db';

/** Stores answers given at one moment. */
export async function addAnswers(answers: Omit<Answer, 'id' | 'answeredAt'>[]) {
  const answeredAt = Date.now();
  await db.answers.bulkAdd(answers.map((answer) => ({ ...answer, answeredAt })));
}

/**
 * Deletes every stored answer, practice test result and quiz result, with `restoreExcluded` also every exclusion
 * and with `clearHard` every hard mark.
 */
export async function deleteAnswers({ restoreExcluded, clearHard }: { restoreExcluded: boolean; clearHard: boolean }) {
  await db.transaction(
    'rw',
    [db.answers, db.testResults, db.quizResults, db.exclusions, db.hardQuestions],
    async () => {
      await db.answers.clear();
      await db.testResults.clear();
      await db.quizResults.clear();
      if (restoreExcluded) {
        await db.exclusions.clear();
      }
      if (clearHard) {
        await db.hardQuestions.clear();
      }
    },
  );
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

/** The ids of the questions with at least one wrong answer; undefined while loading. */
export function useEverWrong() {
  return useLiveQuery(async () => {
    const wrong = await db.answers.filter((answer) => !answer.correct).toArray();
    return new Set(wrong.map((answer) => answer.questionId));
  });
}

/** Questions answered and the right last answers among them. */
export interface Tally {
  answered: number;
  right: number;
}

/**
 * The progress over the answers to questions not excluded: the count of answers, the tally of last
 * answers overall and per category with its question count, and the category with the lowest share
 * of right last answers. Undefined while loading.
 */
export function useStats() {
  return useLiveQuery(async () => {
    const excluded = new Set(await db.exclusions.toCollection().primaryKeys());
    const answers = (await db.answers.orderBy('answeredAt').toArray()).filter(
      (answer) => !excluded.has(answer.questionId),
    );
    const last = new Map<string, boolean>();
    for (const answer of answers) {
      last.set(answer.questionId, answer.correct);
    }
    const byCategory = categories.map((category) => {
      const tally = { category, questions: 0, answered: 0, right: 0 };
      for (const question of questions.filter(
        (candidate) => candidate.category === category.id && !excluded.has(candidate.id),
      )) {
        const right = last.get(question.id);
        tally.questions += 1;
        tally.answered += right === undefined ? 0 : 1;
        tally.right += right === true ? 1 : 0;
      }
      return tally;
    });
    const total = byCategory.reduce<Tally>(
      (sum, tally) => ({ answered: sum.answered + tally.answered, right: sum.right + tally.right }),
      { answered: 0, right: 0 },
    );
    let weakest: (Tally & { category: Category }) | undefined;
    for (const tally of byCategory) {
      if (
        tally.answered > 0 &&
        (weakest === undefined || tally.right / tally.answered < weakest.right / weakest.answered)
      ) {
        weakest = tally;
      }
    }
    return { answers: answers.length, ...total, byCategory, weakest };
  });
}
