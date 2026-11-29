import { renderHook, waitFor } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { addAnswers, useLastAnswers } from '@/data/answers';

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
});
