import { render, screen } from '@testing-library/react';
import { createMemoryRouter, RouterProvider } from 'react-router';
import { describe, expect, it } from 'vitest';
import { db } from '@/data/db';
import { drawTest } from '@/practice/practice';
import { routes } from '@/shell/routes';

function renderAt(path: string) {
  render(<RouterProvider router={createMemoryRouter(routes, { initialEntries: [path] })} />);
}

describe('TestResultPage', () => {
  it('shows a stored result', async () => {
    const items = drawTest(() => 0, new Set());
    const id = await db.testResults.add({
      items: items.map((item) => ({ questionId: item.question.id, order: item.order })),
      answers: items.map((item) => item.question.correct),
      startedAt: 0,
      submittedAt: 30 * 60 * 1000,
    });
    renderAt(`/cvicny-test/${String(id)}`);

    expect(await screen.findByRole('region', { name: 'Výsledek' })).toHaveTextContent('Nad hranicí 80 %');
    expect(screen.getByText(/čas 30:00/)).toBeInTheDocument();
  });

  it.each(['999', 'abc'])('answers an unknown result %s as not found', async (id) => {
    renderAt(`/cvicny-test/${id}`);

    expect(await screen.findByRole('heading', { level: 1, name: 'Stránka nenalezena' })).toBeInTheDocument();
    expect(document.title).toBe('Stránka nenalezena · EvilQuiz');
  });
});
