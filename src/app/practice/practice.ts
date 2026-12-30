import { categories, questions, type CategoryId, type Question } from '@/content/content';

/** A random number in [0, 1), `Math.random` outside tests. */
export type Random = () => number;

/** The order in which a question shows its options, as indexes into `options`. */
export function optionOrder(question: Question, random: Random) {
  const order = [0, 1, 2, 3];
  if (question.fixedOrder !== true) {
    shuffle(order, random);
  }
  return order;
}

function shuffle<T>(items: T[], random: Random) {
  for (let i = items.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [items[i], items[j]] = [items[j] as T, items[i] as T];
  }
  return items;
}

/** Questions answered wrong come back this many questions later, where the pool has more. */
export const returnAfter = 5;
const recentWindow = 10;

/**
 * The next quiz question from `pool`. `last` is the last answer of a question (true when right),
 * `shown` the questions shown so far, oldest first, and `due` the length `shown` has when a wrong
 * question comes back.
 */
export function pickNext({
  pool,
  last,
  shown,
  due,
  random,
}: {
  pool: string[];
  last: (id: string) => boolean | undefined;
  shown: string[];
  due: ReadonlyMap<string, number>;
  random: Random;
}) {
  const previous = shown.at(-1);
  const members = new Set(pool);
  const back = [...due]
    .filter(([id, at]) => at <= shown.length && id !== previous && members.has(id))
    .sort((a, b) => a[1] - b[1])[0];
  if (back !== undefined) {
    return back[0];
  }

  const window = Math.min(recentWindow, pool.length - 1);
  const recent = new Set(window > 0 ? shown.slice(-window) : []);
  const candidates = pool.filter((id) => !recent.has(id));
  const weighted = (candidates.length > 0 ? candidates : pool).map((id) => {
    const right = last(id);
    return { id, weight: right === undefined ? 3 : right ? 1 : 5 };
  });
  let point = random() * weighted.reduce((sum, entry) => sum + entry.weight, 0);
  for (const entry of weighted) {
    point -= entry.weight;
    if (point < 0) {
      return entry.id;
    }
  }
  return weighted.at(-1)?.id;
}

/** One question of a practice test with the order of its options. */
export interface TestItem {
  question: Question;
  order: number[];
}

/**
 * A practice test: the methodology's count of random questions per category, in category order,
 * none of them `excluded`.
 */
export function drawTest(random: Random, excluded: ReadonlySet<string>): TestItem[] {
  return categories.flatMap((category) =>
    shuffle(
      questions.filter((question) => question.category === category.id && !excluded.has(question.id)),
      random,
    )
      .slice(0, category.count)
      .map((question) => ({ question, order: optionOrder(question, random) })),
  );
}

/** The share of points a practice test passes with. */
export const passShare = 0.8;

/** The time limit of a practice test. */
export const testMinutes = 60;
export const testDuration = testMinutes * 60 * 1000;

/** The question count of each category in a practice test: the methodology's, cut to the questions not `excluded`. */
export function testCounts(excluded: ReadonlySet<string>) {
  return categories.map((category) => ({
    category,
    count: Math.min(
      category.count,
      questions.filter((question) => question.category === category.id && !excluded.has(question.id)).length,
    ),
  }));
}

/** The points a practice test of `total` questions passes with. */
export function passMark(total: number) {
  return Math.ceil(total * passShare);
}

const plural = new Intl.PluralRules('cs');

/** A count of points with its Czech noun, `48 bodů`. */
export function points(count: number) {
  const form = plural.select(count);
  return `${String(count)} ${form === 'one' ? 'bod' : form === 'few' ? 'body' : 'bodů'}`;
}

/** A duration as minutes and seconds, `47:05`. */
export function clock(ms: number) {
  const seconds = Math.max(0, Math.ceil(ms / 1000));
  return `${String(Math.floor(seconds / 60))}:${String(seconds % 60).padStart(2, '0')}`;
}

const questionById = new Map(questions.map((question) => [question.id, question]));

/** The items of a stored test, undefined where a question is no longer in the content. */
export function restoreItems(items: { questionId: string; order: number[] }[]): TestItem[] | undefined {
  const restored = items.flatMap(({ questionId, order }) => {
    const question = questionById.get(questionId);
    return question === undefined ? [] : [{ question, order }];
  });
  return restored.length === items.length ? restored : undefined;
}

/** The score of a practice test; `answers` holds the chosen original option index of each item. */
export function scoreTest(items: TestItem[], answers: (number | undefined)[]) {
  const right = items.map((item, index) => answers[index] === item.question.correct);
  const byCategory = new Map<CategoryId, { right: number; total: number }>();
  items.forEach((item, index) => {
    const entry = byCategory.get(item.question.category) ?? { right: 0, total: 0 };
    entry.total += 1;
    entry.right += right[index] ? 1 : 0;
    byCategory.set(item.question.category, entry);
  });
  const score = right.filter(Boolean).length;
  return {
    score,
    passed: score >= passMark(items.length),
    byCategory: categories.map((category) => ({
      category,
      ...(byCategory.get(category.id) ?? { right: 0, total: 0 }),
    })),
    wrong: items.flatMap((_, index) => (right[index] ? [] : [index])),
  };
}

/** Why a quiz ended by itself. */
export const exhaustedText = 'Z vybraných otázek už žádná nezbývá, kvíz proto skončil.';

/** The name of each quiz mode. */
export const quizModeNames = {
  all: 'Všechny otázky',
  unanswered: 'Jen nezodpovězené',
  mistakes: 'Jen chyby',
  everWrong: 'Jen někdy chybné',
  hard: 'Jen těžké',
  round: 'Chyby z kola',
} as const;

/** The categories of a quiz in words: all of them, the one by name, or their count. */
export function quizScope(chosen: CategoryId[]) {
  if (chosen.length === categories.length) {
    return 'všechny kategorie';
  }
  if (chosen.length === 1) {
    return categories.find((category) => category.id === chosen[0])?.name ?? '';
  }
  return `${String(chosen.length)} ${plural.select(chosen.length) === 'few' ? 'kategorie' : 'kategorií'}`;
}

/**
 * The score of an ended quiz over every answer, by category in the order of `categories` and only
 * where it has answers. Each wrong answer keeps its step number and whether a later answer in the
 * quiz got its question right. Steps of questions no longer in the content are left out.
 */
export function scoreQuiz(steps: { questionId: string; order: number[]; chosen: number }[]) {
  const answers = steps.flatMap((step, index) => {
    const question = questionById.get(step.questionId);
    return question === undefined ? [] : [{ question, chosen: step.chosen, number: index + 1 }];
  });
  const isRight = (answer: (typeof answers)[number]) => answer.chosen === answer.question.correct;
  return {
    right: answers.filter(isRight).length,
    total: answers.length,
    byCategory: categories.flatMap((category) => {
      const inCategory = answers.filter((answer) => answer.question.category === category.id);
      return inCategory.length === 0
        ? []
        : [{ category, right: inCategory.filter(isRight).length, total: inCategory.length }];
    }),
    wrong: answers.flatMap((answer, index) =>
      isRight(answer)
        ? []
        : [
            {
              ...answer,
              again: answers
                .slice(index + 1)
                .some((later) => later.question.id === answer.question.id && isRight(later)),
            },
          ],
    ),
  };
}
