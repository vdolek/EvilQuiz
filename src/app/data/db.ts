import { Dexie, type EntityTable } from 'dexie';
import type { CategoryId } from '@/content/content';

/** One answer to a question; `chosen` indexes the options in their original order. */
export interface Answer {
  id: number;
  questionId: string;
  chosen: number;
  correct: boolean;
  mode: 'quiz' | 'test';
  answeredAt: number;
}

/** The practice test in progress, the only row: its questions with their option order and the answers so far. */
export interface RunningTest {
  id: 'running';
  items: { questionId: string; order: number[] }[];
  /** The chosen original option index of each item. */
  answers: (number | undefined)[];
  current: number;
  startedAt: number;
}

/**
 * The questions of a quiz: every one, those without an answer, the last answered wrong, those ever answered wrong, the
 * hard ones, or the wrong ones of an ended quiz.
 */
export type QuizMode = 'all' | 'unanswered' | 'mistakes' | 'everWrong' | 'hard' | 'round';

/** The quiz in progress, the only row: its settings and every question shown so far, oldest first. */
export interface RunningQuiz {
  id: 'running';
  categories: CategoryId[];
  mode: QuizMode;
  /** The questions of a `round` quiz: those answered wrong in an ended quiz. */
  questions?: string[] | undefined;
  /** The chosen original option index of a step, none before the answer. */
  steps: { questionId: string; order: number[]; chosen?: number | undefined }[];
  /** The index of the step on screen. */
  position: number;
  /** Pairs of a question answered wrong and the step count at which it comes back. */
  due: [string, number][];
  /** Questions excluded in this quiz, ahead of the stored exclusions that may still be loading. */
  excluded: string[];
  /** Whether the pool ran out after the last step. */
  exhausted: boolean;
  startedAt: number;
}

/** A submitted practice test, kept to show its result again. */
export interface TestResult {
  id: number;
  items: { questionId: string; order: number[] }[];
  /** The chosen original option index of each item. */
  answers: (number | undefined)[];
  startedAt: number;
  submittedAt: number;
}

/** An ended quiz with at least one answer, kept to show its result again. */
export interface QuizResult {
  id: number;
  categories: CategoryId[];
  mode: QuizMode;
  /** The answered questions, oldest first, with the chosen original option index. */
  steps: { questionId: string; order: number[]; chosen: number }[];
  /** Whether the quiz ended because no question was left. */
  exhausted: boolean;
  startedAt: number;
  endedAt: number;
}

/** A question left out of the quiz, the practice test and the statistics. */
export interface Exclusion {
  questionId: string;
  excludedAt: number;
}

/** A question marked as hard, practised in the quiz of hard questions. */
export interface HardQuestion {
  questionId: string;
  markedAt: number;
}

// Each schema change is a new version() call; a released version is never edited.
export class EvilQuizDb extends Dexie {
  answers!: EntityTable<Answer, 'id'>;
  runningTests!: EntityTable<RunningTest, 'id'>;
  testResults!: EntityTable<TestResult, 'id'>;
  exclusions!: EntityTable<Exclusion, 'questionId'>;
  runningQuizzes!: EntityTable<RunningQuiz, 'id'>;
  hardQuestions!: EntityTable<HardQuestion, 'questionId'>;
  quizResults!: EntityTable<QuizResult, 'id'>;

  constructor() {
    super('evilquiz');
    this.version(1).stores({});
    this.version(2).stores({ answers: '++id, questionId, answeredAt' });
    this.version(3).stores({ runningTests: 'id' });
    this.version(4).stores({ testResults: '++id, submittedAt' });
    this.version(5).stores({ exclusions: 'questionId' });
    this.version(6).stores({ runningQuizzes: 'id' });
    this.version(7).stores({ hardQuestions: 'questionId' });
    this.version(8).stores({ quizResults: '++id, endedAt' });
    this.on('ready', () => {
      if ('storage' in navigator) {
        void navigator.storage.persist();
      }
    });
  }
}

export const db = new EvilQuizDb();
