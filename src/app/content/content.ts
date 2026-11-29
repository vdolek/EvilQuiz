import commentsJson from '@/content/comments.json';
import questionsJson from '@/content/questions.json';
import testsJson from '@/content/tests.json';

// Areas of the test methodology (docs/sources/Metodika_hodnoceni_testu_.pdf) with their question counts.
// `short` is the name where space is tight.
export const categories = [
  { id: 'TP', name: 'Trestní právo', short: 'Trestní právo', count: 20 },
  { id: 'OP', name: 'Civilní právo', short: 'Civilní právo', count: 5 },
  { id: 'SP', name: 'Správní právo', short: 'Správní právo', count: 5 },
  { id: 'UP', name: 'Ústavní právo', short: 'Ústavní právo', count: 5 },
  { id: 'SZ', name: 'Státní zastupitelství a justice', short: 'SZ a justice', count: 10 },
  { id: 'VZ', name: 'Obecné znalosti', short: 'Obecné znalosti', count: 10 },
  { id: 'LOG', name: 'Logické myšlení', short: 'Logické myšlení', count: 5 },
] as const;

export type CategoryId = (typeof categories)[number]['id'];

/** One past test; `id` is its date, `YYYY-MM-DD`, or `YYYY-MM` where the source gives no day. */
export interface Test {
  id: string;
  label: string;
  /** The prosecution office that held the test, where the source names it. */
  office?: string;
  source: string;
}

/** Where a question appeared: its number in the test and its question-bank code, if printed. */
export interface Occurrence {
  test: string;
  number: number;
  code?: string;
}

export interface Question {
  id: string;
  category: CategoryId;
  text: string;
  options: [string, string, string, string];
  /** Index of the officially correct option. */
  correct: number;
  /** The options refer to each other, so they keep their order. */
  fixedOrder?: true;
  occurrences: Occurrence[];
}

export interface Source {
  label: string;
  url: string;
}

/** The study comment of a question, Markdown; `warning` says where the official answer is outdated or disputable. */
export interface QuestionComment {
  id: string;
  comment: string;
  warning?: string;
  sources: Source[];
}

export const tests: Test[] = testsJson;
export const questions = questionsJson as Question[];
export const comments: QuestionComment[] = commentsJson;

export type Category = (typeof categories)[number];

export const categoryById = Object.fromEntries(categories.map((category) => [category.id, category])) as Record<
  CategoryId,
  Category
>;

const monthFormat = new Intl.DateTimeFormat('cs', { month: 'long', year: 'numeric', timeZone: 'UTC' });

const offices = new Map(tests.map((test) => [test.id, test.office]));

/** A test by its date in Czech and its office: `5. 9. 2023 · KSZ Plzeň`, or `březen 2026` where the day is unknown. */
export function testName(id: string) {
  const [year = 0, month = 1, day] = id.split('-').map(Number);
  const date =
    day === undefined
      ? monthFormat.format(Date.UTC(year, month - 1))
      : `${String(day)}. ${String(month)}. ${String(year)}`;
  const office = offices.get(id);
  return office === undefined ? date : `${date} · ${office}`;
}
