import { describe, expect, it } from 'vitest';
import { categories, comments, questions, tests } from '@/content/content';

describe('content', () => {
  it('keeps every question well formed', () => {
    const categoryIds: string[] = categories.map((category) => category.id);

    for (const question of questions) {
      expect(categoryIds, question.id).toContain(question.category);
      expect(question.options, question.id).toHaveLength(4);
      expect(new Set(question.options).size, question.id).toBe(4);
      expect([0, 1, 2, 3], question.id).toContain(question.correct);
    }
    expect(new Set(questions.map((question) => question.id)).size).toBe(questions.length);
  });

  it('places exactly one question at each of the 60 positions of every test', () => {
    for (const test of tests) {
      const numbers = questions
        .flatMap((question) => question.occurrences)
        .filter((occurrence) => occurrence.test === test.id)
        .map((occurrence) => occurrence.number)
        .sort((a, b) => a - b);

      expect(numbers, test.id).toEqual(Array.from({ length: 60 }, (_, index) => index + 1));
    }
  });

  it('gives every question exactly one comment with https sources', () => {
    expect(comments.map((comment) => comment.id).sort()).toEqual(questions.map((question) => question.id).sort());

    for (const comment of comments) {
      expect(comment.comment.trim(), comment.id).not.toBe('');
      for (const source of comment.sources) {
        expect(source.url, comment.id).toMatch(/^https:\/\//);
      }
    }
  });
});
