import { useLiveQuery } from 'dexie-react-hooks';
import { addAnswers } from '@/data/answers';
import { db, type Answer, type TestResult } from '@/data/db';

/**
 * Stores a submitted practice test with its answers and forgets the test in progress, at once.
 * Resolves to the id of the stored result.
 */
export async function finishTest(result: Omit<TestResult, 'id'>, answers: Omit<Answer, 'id' | 'answeredAt'>[]) {
  return db.transaction('rw', db.answers, db.testResults, db.runningTests, async () => {
    await addAnswers(answers);
    await db.runningTests.delete('running');
    return db.testResults.add(result);
  });
}

/** Every practice test result, newest first; undefined while loading. */
export function useTestResults() {
  return useLiveQuery(() => db.testResults.orderBy('submittedAt').reverse().toArray());
}

/** One practice test result by the id in its URL, null where there is none; undefined while loading. */
export function useTestResult(id: string) {
  return useLiveQuery(async () => (/^\d+$/.test(id) ? ((await db.testResults.get(Number(id))) ?? null) : null), [id]);
}
