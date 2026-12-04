import { renderHook, waitFor } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { addAnswers, deleteAnswers, useLastAnswers, useStats } from '@/data/answers';
import { db } from '@/data/db';
import { excludeQuestion } from '@/data/exclusions';
import { markHard } from '@/data/hardQuestions';

describe('answers', () => {
  it('keeps the last answer of each question', async () => {
    vi.useFakeTimers({ toFake: ['Date'], now: 1000 });
    await addAnswers([
      { questionId: 'a', chosen: 1, correct: false, mode: 'quiz' },
      { questionId: 'b', chosen: 0, correct: true, mode: 'quiz' },
    ]);
    vi.setSystemTime(2000);
    await addAnswers([{ questionId: 'a', chosen: 2, correct: true, mode: 'test' }]);
    vi.useRealTimers();

    const { result } = renderHook(() => useLastAnswers());

    await waitFor(() => {
      expect(result.current?.size).toBe(2);
    });
    expect(result.current?.get('a')).toMatchObject({ chosen: 2, correct: true, mode: 'test', answeredAt: 2000 });
    expect(result.current?.get('b')).toMatchObject({ chosen: 0, correct: true, mode: 'quiz', answeredAt: 1000 });
  });

  it('follows new answers', async () => {
    const { result } = renderHook(() => useLastAnswers());
    await waitFor(() => {
      expect(result.current?.size).toBe(0);
    });

    await addAnswers([{ questionId: 'a', chosen: 3, correct: false, mode: 'quiz' }]);

    await waitFor(() => {
      expect(result.current?.get('a')?.correct).toBe(false);
    });
  });

  it('tallies the last answers overall and per category and finds the weakest category', async () => {
    vi.useFakeTimers({ toFake: ['Date'], now: 1000 });
    await addAnswers([
      { questionId: '80b61a61', chosen: 0, correct: false, mode: 'quiz' },
      { questionId: '5aea454e', chosen: 0, correct: true, mode: 'quiz' },
      { questionId: 'b948ce1e', chosen: 0, correct: false, mode: 'test' },
      { questionId: 'e8ccca8a', chosen: 0, correct: true, mode: 'test' },
    ]);
    vi.setSystemTime(2000);
    await addAnswers([
      { questionId: '80b61a61', chosen: 1, correct: true, mode: 'quiz' },
      { questionId: 'b948ce1e', chosen: 1, correct: false, mode: 'quiz' },
    ]);
    vi.useRealTimers();

    const { result } = renderHook(() => useStats());

    await waitFor(() => {
      expect(result.current?.answers).toBe(6);
    });
    expect(result.current).toMatchObject({ answered: 4, right: 3 });
    const tallies = result.current?.byCategory.map(({ category, questions, answered, right }) => [
      category.id,
      questions,
      answered,
      right,
    ]);
    expect(tallies).toEqual([
      ['TP', 242, 2, 2],
      ['OP', 85, 2, 1],
      ['SP', 64, 0, 0],
      ['UP', 61, 0, 0],
      ['SZ', 116, 0, 0],
      ['VZ', 140, 0, 0],
      ['LOG', 62, 0, 0],
    ]);
    expect(result.current?.weakest?.category.id).toBe('OP');
  });

  it('has no weakest category before the first answer', async () => {
    const { result } = renderHook(() => useStats());

    await waitFor(() => {
      expect(result.current?.answers).toBe(0);
    });
    expect(result.current?.weakest).toBeUndefined();
  });

  it('leaves the excluded questions and their answers out of the statistics', async () => {
    await addAnswers([
      { questionId: '80b61a61', chosen: 0, correct: false, mode: 'quiz' },
      { questionId: '5aea454e', chosen: 0, correct: true, mode: 'quiz' },
    ]);
    await excludeQuestion('80b61a61');

    const { result } = renderHook(() => useStats());

    await waitFor(() => {
      expect(result.current?.answers).toBe(1);
    });
    expect(result.current).toMatchObject({ answered: 1, right: 1 });
    expect(result.current?.byCategory.find(({ category }) => category.id === 'TP')).toMatchObject({
      questions: 241,
      answered: 1,
      right: 1,
    });
  });

  it('deletes the test and quiz results with the answers and keeps the exclusions and hard marks', async () => {
    await addAnswers([{ questionId: 'a', chosen: 1, correct: false, mode: 'test' }]);
    await db.testResults.add({ items: [], answers: [], startedAt: 0, submittedAt: 1 });
    await db.quizResults.add({ categories: [], mode: 'all', steps: [], exhausted: false, startedAt: 0, endedAt: 1 });
    await excludeQuestion('a');
    await markHard('a', true);

    await deleteAnswers({ restoreExcluded: false, clearHard: false });

    expect(await db.answers.count()).toBe(0);
    expect(await db.testResults.count()).toBe(0);
    expect(await db.quizResults.count()).toBe(0);
    expect(await db.exclusions.count()).toBe(1);
    expect(await db.hardQuestions.count()).toBe(1);
  });

  it('deletes the exclusions and the hard marks with the answers on request', async () => {
    await excludeQuestion('a');
    await markHard('b', true);

    await deleteAnswers({ restoreExcluded: true, clearHard: true });

    expect(await db.exclusions.count()).toBe(0);
    expect(await db.hardQuestions.count()).toBe(0);
  });
});
