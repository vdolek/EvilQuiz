import { useLiveQuery } from 'dexie-react-hooks';
import { db, type RunningTest } from '@/data/db';

/** The practice test in progress, null without one; undefined while loading. */
export function useRunningTest() {
  return useLiveQuery(async () => (await db.runningTests.get('running')) ?? null);
}

/** Keeps the practice test in progress across reloads and leaving the page. */
export async function saveRunningTest(test: Omit<RunningTest, 'id'>) {
  await db.runningTests.put({ ...test, id: 'running' });
}

/** Forgets the practice test in progress. */
export async function deleteRunningTest() {
  await db.runningTests.delete('running');
}
