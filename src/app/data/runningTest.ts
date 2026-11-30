import { useLiveQuery } from 'dexie-react-hooks';
import { db, type RunningTest } from '@/data/db';

/** The practice test in progress, null without one; undefined while loading. */
export function useRunningTest() {
  return useLiveQuery(async () => (await db.runningTests.get('running')) ?? null);
}

/** Keeps a new practice test in progress across reloads and leaving the page, replacing any other. */
export async function startRunningTest(test: Omit<RunningTest, 'id'>) {
  await db.runningTests.put({ ...test, id: 'running' });
}

/** Saves a change of the practice test in progress, unless it was ended or replaced meanwhile. */
export async function saveRunningTest(test: Omit<RunningTest, 'id'>) {
  await db.transaction('rw', db.runningTests, async () => {
    if ((await db.runningTests.get('running'))?.startedAt === test.startedAt) {
      await db.runningTests.put({ ...test, id: 'running' });
    }
  });
}

/** Forgets the practice test in progress. */
export async function deleteRunningTest() {
  await db.runningTests.delete('running');
}
