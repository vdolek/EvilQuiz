import { render, screen } from '@testing-library/react';
import { createMemoryRouter, RouterProvider } from 'react-router';
import { describe, expect, it } from 'vitest';
import { questions, type Question } from '@/content/content';
import { db } from '@/data/db';
import { routes } from '@/shell/routes';

function renderAt(path: string) {
  render(<RouterProvider router={createMemoryRouter(routes, { initialEntries: [path] })} />);
}

describe('QuizResultPage', () => {
  it('shows a stored result', async () => {
    const [first, second] = questions as [Question, Question];
    const id = await db.quizResults.add({
      categories: [first.category],
      mode: 'all',
      steps: [
        { questionId: first.id, order: [0, 1, 2, 3], chosen: (first.correct + 1) % 4 },
        { questionId: second.id, order: [0, 1, 2, 3], chosen: second.correct },
        { questionId: first.id, order: [0, 1, 2, 3], chosen: first.correct },
      ],
      exhausted: false,
      startedAt: 0,
      endedAt: 5 * 60 * 1000,
    });
    renderAt(`/kviz/${String(id)}`);

    expect(await screen.findByRole('region', { name: 'Výsledek' })).toHaveTextContent('Všechny otázky');
    expect(screen.getByText(/čas 5:00/)).toBeInTheDocument();
    expect(screen.getByText('Chybné odpovědi (1)')).toBeInTheDocument();
    expect(screen.getByText('Napodruhé správně')).toBeInTheDocument();
  });

  it('answers an unknown result as not found', async () => {
    renderAt('/kviz/999');

    expect(await screen.findByRole('heading', { level: 1, name: 'Stránka nenalezena' })).toBeInTheDocument();
  });
});
