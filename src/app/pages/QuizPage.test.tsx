import { fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { createMemoryRouter, RouterProvider } from 'react-router';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { questions, type Question } from '@/content/content';
import { addAnswers } from '@/data/answers';
import { db } from '@/data/db';
import { optionOrder } from '@/practice/practice';
import { routes } from '@/shell/routes';

function renderAt(path: string) {
  render(<RouterProvider router={createMemoryRouter(routes, { initialEntries: [path] })} />);
}

async function start() {
  const button = await screen.findByRole('button', { name: 'Spustit kvíz' });
  await waitFor(() => {
    expect(button).toBeEnabled();
  });
  fireEvent.click(button);
}

/** The key that chooses `option` of `question`, the random order being fixed at 0. */
function key(question: Question, option: number) {
  return String(optionOrder(question, () => 0).indexOf(option) + 1);
}

const main = () => within(screen.getByRole('main'));

describe('QuizPage', () => {
  beforeEach(() => {
    vi.spyOn(Math, 'random').mockReturnValue(0);
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('offers every category and question', async () => {
    renderAt('/kviz');

    expect(await screen.findByRole('heading', { level: 1, name: 'Kvíz' })).toBeInTheDocument();
    expect(screen.getByRole('radio', { name: /Všechny otázky/ })).toBeChecked();
    expect(screen.getByText('770 ve vybraných kategoriích')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Zrušit výběr' }));

    expect(screen.getByText('0 ve vybraných kategoriích')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Spustit kvíz' })).toBeDisabled();
  });

  it('stores a keyboard answer, reveals it and moves on with Enter', async () => {
    const [question] = questions as [Question];
    renderAt('/kviz');
    await start();

    expect(main().getByRole('heading', { level: 1, name: question.text })).toBeInTheDocument();
    fireEvent.keyDown(window, { key: key(question, question.correct) });

    expect(main().getByRole('heading', { name: 'Komentář' })).toBeInTheDocument();
    expect(main().getByText('1 z 1 správně')).toBeInTheDocument();
    expect(main().getByRole('button', { name: /Další otázka/ })).toHaveFocus();
    await waitFor(async () => {
      expect(await db.answers.toArray()).toMatchObject([
        { questionId: question.id, chosen: question.correct, correct: true, mode: 'quiz' },
      ]);
    });

    fireEvent.keyDown(window, { key: 'Enter' });

    expect(main().queryByRole('heading', { name: 'Komentář' })).not.toBeInTheDocument();
    expect(main().queryByRole('heading', { level: 1, name: question.text })).not.toBeInTheDocument();
    expect(main().getByText('2. otázka')).toBeInTheDocument();
    expect(main().getByRole('heading', { level: 1 })).toHaveFocus();
  });

  it('asks only the mistakes until they are answered right', async () => {
    const [mistake, other] = questions.slice(5, 7) as [Question, Question];
    await addAnswers([
      { questionId: mistake.id, chosen: (mistake.correct + 1) % 4, correct: false, mode: 'test' },
      { questionId: other.id, chosen: 0, correct: true, mode: 'test' },
    ]);
    renderAt('/kviz?rezim=chyby');

    expect(await screen.findByText('1 s chybnou poslední odpovědí')).toBeInTheDocument();
    expect(screen.getByRole('radio', { name: /Jen chyby/ })).toBeChecked();
    await start();

    expect(main().getByRole('heading', { level: 1, name: mistake.text })).toBeInTheDocument();
    fireEvent.keyDown(window, { key: key(mistake, mistake.correct) });
    fireEvent.click(main().getByRole('button', { name: /Další otázka/ }));

    expect(main().getByText('Ve vybraných kategoriích už nezbývá žádná chyba.')).toBeInTheDocument();
  });
});
