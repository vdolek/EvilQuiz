import { describe, expect, it } from 'vitest';
import { categories, questions, type Question } from '@/content/content';
import { drawTest, optionOrder, pickNext, scoreQuiz, scoreTest, type Random } from '@/practice/practice';

/** A seeded generator, so that a run repeats. */
function seeded(seed: number): Random {
  let state = seed;
  return () => {
    state = (state * 1103515245 + 12345) % 2 ** 31;
    return state / 2 ** 31;
  };
}

const ids = (count: number) => Array.from({ length: count }, (_, index) => `q${String(index)}`);

describe('optionOrder', () => {
  it('shuffles the options unless their order is fixed', () => {
    const fixed = questions.find((question) => question.fixedOrder === true);
    const free = questions.find((question) => question.fixedOrder !== true);
    const random = seeded(1);

    expect(fixed && optionOrder(fixed, random)).toEqual([0, 1, 2, 3]);
    const orders = Array.from({ length: 20 }, () => (free ? optionOrder(free, random).join('') : ''));
    expect(orders.every((order) => order.split('').sort().join('') === '0123')).toBe(true);
    expect(new Set(orders).size).toBeGreaterThan(1);
  });
});

describe('pickNext', () => {
  it('weighs a never answered question 3, a wrong one 5 and a right one 1', () => {
    const last = (id: string) => ({ wrong: false, right: true })[id];
    const pick = (point: number) =>
      pickNext({ pool: ['new', 'wrong', 'right'], last, shown: [], due: new Map(), random: () => point / 9 });

    expect([0, 2.9, 3, 7.9, 8, 8.9].map(pick)).toEqual(['new', 'new', 'wrong', 'wrong', 'right', 'right']);
  });

  it('never repeats the previous question and avoids the last ten shown', () => {
    const pool = ids(12);
    const random = seeded(2);
    const shown: string[] = [];
    for (let i = 0; i < 200; i++) {
      const next = pickNext({ pool, last: () => undefined, shown, due: new Map(), random });
      expect(shown.slice(-10)).not.toContain(next);
      shown.push(next ?? '');
    }
  });

  it('repeats no question twice in a row in a small pool', () => {
    const random = seeded(3);
    const shown = ['q0'];
    for (let i = 0; i < 50; i++) {
      const next = pickNext({ pool: ids(2), last: () => undefined, shown, due: new Map(), random });
      expect(next).not.toBe(shown.at(-1));
      shown.push(next ?? '');
    }
  });

  it('brings a wrong question back when it is due', () => {
    const shown = ids(5);
    const due = new Map([['q1', 5]]);
    const pick = (length: number) =>
      pickNext({ pool: ids(20), last: () => undefined, shown: shown.slice(0, length), due, random: seeded(4) });

    expect(pick(4)).not.toBe('q1');
    expect(pick(5)).toBe('q1');
  });

  it('picks only from the pool', () => {
    const random = seeded(5);
    const pool = ['q3', 'q7'];
    const shown = ids(10);
    const due = new Map([['q1', 0]]);

    expect(pickNext({ pool, last: () => false, shown, due, random })).toMatch(/^q[37]$/);
    expect(pickNext({ pool: [], last: () => false, shown, due, random })).toBeUndefined();
  });
});

describe('drawTest', () => {
  it('draws the count of each category, in category order, without repeats', () => {
    const items = drawTest(seeded(6), new Set());

    expect(items).toHaveLength(60);
    expect(new Set(items.map((item) => item.question.id)).size).toBe(60);
    expect(items.map((item) => item.question.category)).toEqual(
      categories.flatMap((category) => Array<string>(category.count).fill(category.id)),
    );
  });

  it('draws no excluded question', () => {
    const [kept, ...rest] = questions.filter((question) => question.category === 'LOG');
    const excluded = new Set(rest.map((question) => question.id));

    const items = drawTest(seeded(8), excluded);

    expect(items.filter((item) => item.question.category === 'LOG').map((item) => item.question.id)).toEqual([
      kept?.id,
    ]);
  });
});

describe('scoreTest', () => {
  it('counts right answers per category, an unanswered one as wrong, and passes at 80 %', () => {
    const items = drawTest(seeded(7), new Set());
    const answers = items.map((item, index) =>
      index < 12 ? (item.question.correct + 1) % 4 : index < 14 ? undefined : item.question.correct,
    );

    const result = scoreTest(items, answers);

    expect(result.score).toBe(46);
    expect(result.passed).toBe(false);
    expect(result.wrong).toEqual(ids(14).map((_, index) => index));
    expect(result.byCategory[0]).toMatchObject({ right: 6, total: 20 });
    expect(result.byCategory[1]).toMatchObject({ right: 5, total: 5 });
    expect(
      scoreTest(
        items,
        answers.map((answer, index) => (index < 2 ? items[index]?.question.correct : answer)),
      ),
    ).toMatchObject({ score: 48, passed: true });
  });
});

describe('scoreQuiz', () => {
  it('counts every answer, breaks down only the answered categories and marks a mistake answered right later', () => {
    const inCategory = (index: number) => questions.filter((question) => question.category === categories[index]?.id);
    const [a, b] = inCategory(0) as [Question, Question];
    const [c] = inCategory(2) as [Question];
    const step = (question: Question, right: boolean) => ({
      questionId: question.id,
      order: [0, 1, 2, 3],
      chosen: right ? question.correct : (question.correct + 1) % 4,
    });

    const result = scoreQuiz([
      step(a, false),
      step(b, false),
      { questionId: 'gone', order: [0, 1, 2, 3], chosen: 0 },
      step(c, true),
      step(a, true),
    ]);

    expect(result).toMatchObject({ right: 2, total: 4 });
    expect(result.byCategory.map((entry) => [entry.category.id, entry.right, entry.total])).toEqual([
      [categories[0].id, 1, 3],
      [categories[2].id, 1, 1],
    ]);
    expect(result.wrong.map((answer) => [answer.question.id, answer.number, answer.again])).toEqual([
      [a.id, 1, true],
      [b.id, 2, false],
    ]);
  });
});
