import { act, fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { createMemoryRouter, RouterProvider } from 'react-router';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { questions, type Question } from '@/content/content';
import { addAnswers } from '@/data/answers';
import { db } from '@/data/db';
import { excludeQuestion } from '@/data/exclusions';
import { markHard } from '@/data/hardQuestions';
import { exhaustedText, optionOrder } from '@/practice/practice';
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

    expect(await screen.findByRole('heading', { level: 1, name: 'Výsledek kvízu' })).toBeInTheDocument();
    expect(screen.getByText(exhaustedText)).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Procvičit chyby z tohoto kola' })).not.toBeInTheDocument();
  });

  it('asks the questions ever answered wrong until each is answered right', async () => {
    const [mistake, other] = questions.slice(5, 7) as [Question, Question];
    const wrong = (mistake.correct + 1) % 4;
    await addAnswers([
      { questionId: mistake.id, chosen: wrong, correct: false, mode: 'test' },
      { questionId: other.id, chosen: other.correct, correct: true, mode: 'test' },
    ]);
    await addAnswers([{ questionId: mistake.id, chosen: mistake.correct, correct: true, mode: 'quiz' }]);
    renderAt('/kviz');

    fireEvent.click(await screen.findByRole('radio', { name: /Jen někdy chybné/ }));
    expect(await screen.findByText('1 s aspoň jednou chybnou odpovědí')).toBeInTheDocument();
    await start();

    expect(main().getByRole('heading', { level: 1, name: mistake.text })).toBeInTheDocument();
    fireEvent.keyDown(window, { key: key(mistake, wrong) });
    fireEvent.keyDown(window, { key: 'Enter' });
    expect(main().getByRole('heading', { level: 1, name: mistake.text })).toBeInTheDocument();
    fireEvent.keyDown(window, { key: key(mistake, mistake.correct) });
    fireEvent.keyDown(window, { key: 'Enter' });

    expect(await screen.findByText(exhaustedText)).toBeInTheDocument();
  });

  it('does not end a stored quiz by a key pressed while the answers load', async () => {
    const [done, left] = questions.slice(5, 7) as [Question, Question];
    await addAnswers(
      [done, left].map((question) => ({
        questionId: question.id,
        chosen: (question.correct + 1) % 4,
        correct: false,
        mode: 'test' as const,
      })),
    );
    await db.runningQuizzes.put({
      id: 'running',
      categories: [done.category, left.category],
      mode: 'everWrong',
      steps: [{ questionId: done.id, order: optionOrder(done, () => 0), chosen: done.correct }],
      position: 0,
      due: [],
      excluded: [],
      exhausted: false,
      startedAt: Date.now(),
    });
    let release: () => void = () => undefined;
    const gate = new Promise<void>((resolve) => {
      release = resolve;
    });
    const filter = db.answers.filter.bind(db.answers);
    const spy = vi.spyOn(db.answers, 'filter').mockImplementation((matching) => {
      const collection = filter(matching);
      const toArray = collection.toArray.bind(collection);
      collection.toArray = (() => gate.then(() => toArray())) as typeof collection.toArray;
      return collection;
    });
    renderAt('/kviz');
    await waitFor(() => {
      expect(spy).toHaveBeenCalled();
    });
    // Time for the other queries to resolve.
    await act(() => new Promise((resolve) => setTimeout(resolve, 100)));

    fireEvent.keyDown(window, { key: 'Enter' });
    release();

    await screen.findByRole('button', { name: /Další otázka/ });
    // The key listener may be added after the button shows.
    await waitFor(() => {
      fireEvent.keyDown(window, { key: 'Enter' });
      expect(main().getByRole('heading', { level: 1, name: left.text })).toBeInTheDocument();
    });
    expect(screen.queryByText(exhaustedText)).not.toBeInTheDocument();
  });

  it('asks only the unanswered questions and brings a wrong one back until it is right', async () => {
    const [wrong, right, ...answered] = questions as [Question, Question, ...Question[]];
    await addAnswers(
      answered.map((question, index) => ({
        questionId: question.id,
        chosen: 0,
        correct: index % 2 === 0,
        mode: 'test' as const,
      })),
    );
    renderAt('/kviz');

    fireEvent.click(await screen.findByRole('radio', { name: /Jen nezodpovězené/ }));
    expect(await screen.findByText('2 zatím bez odpovědi')).toBeInTheDocument();
    await start();

    expect(main().getByRole('heading', { level: 1, name: wrong.text })).toBeInTheDocument();
    fireEvent.keyDown(window, { key: key(wrong, (wrong.correct + 1) % 4) });
    fireEvent.keyDown(window, { key: 'Enter' });
    expect(main().getByRole('heading', { level: 1, name: right.text })).toBeInTheDocument();
    fireEvent.keyDown(window, { key: key(right, right.correct) });
    fireEvent.keyDown(window, { key: 'Enter' });
    expect(main().getByRole('heading', { level: 1, name: wrong.text })).toBeInTheDocument();
    fireEvent.keyDown(window, { key: key(wrong, wrong.correct) });
    fireEvent.keyDown(window, { key: 'Enter' });

    expect(await screen.findByText(exhaustedText)).toBeInTheDocument();
  });

  it('asks only the hard questions and marks them with the button or T', async () => {
    const [first, hard] = questions.slice(8, 10) as [Question, Question];
    await markHard(hard.id, true);
    await markHard(first.id, true);
    await excludeQuestion(first.id);
    renderAt('/kviz');

    fireEvent.click(await screen.findByRole('radio', { name: /Jen těžké/ }));
    expect(screen.getByText('1 označená jako těžká')).toBeInTheDocument();
    await start();

    expect(main().getByRole('heading', { level: 1, name: hard.text })).toBeInTheDocument();
    expect(main().getByText('Kvíz · všechny kategorie · jen těžké')).toBeInTheDocument();
    fireEvent.click(main().getByRole('button', { pressed: true, name: /Těžká/ }));
    expect(await main().findByRole('button', { pressed: false, name: /Těžká/ })).toBeInTheDocument();
    expect(await db.hardQuestions.get(hard.id)).toBeUndefined();

    fireEvent.keyDown(window, { key: 't' });

    expect(await main().findByRole('button', { pressed: true, name: /Těžká/ })).toBeInTheDocument();
    expect(await db.hardQuestions.get(hard.id)).toBeDefined();
  });

  it('leaves the excluded questions out and excludes the answered one after confirming', async () => {
    const [first, second, third] = questions as [Question, Question, Question];
    await excludeQuestion(first.id);
    renderAt('/kviz');

    expect(await screen.findByText('769 ve vybraných kategoriích')).toBeInTheDocument();
    await start();
    expect(main().getByRole('heading', { level: 1, name: second.text })).toBeInTheDocument();
    fireEvent.keyDown(window, { key: key(second, second.correct) });

    fireEvent.click(screen.getByRole('button', { name: 'Vyřadit z testování' }));
    const dialog = screen.getByRole('dialog', { name: 'Vyřadit otázku z testování?' });
    fireEvent.click(within(dialog).getByRole('button', { name: 'Vyřadit' }));

    expect(main().getByRole('heading', { level: 1, name: third.text })).toBeInTheDocument();
    await waitFor(async () => {
      expect(await db.exclusions.count()).toBe(2);
    });
    expect(await db.answers.where('questionId').equals(second.id).count()).toBe(1);
  });

  it('browses back through the answered questions without changing them', async () => {
    const [first, second] = questions as [Question, Question];
    renderAt('/kviz');
    await start();
    fireEvent.keyDown(window, { key: key(first, first.correct) });
    fireEvent.keyDown(window, { key: 'Enter' });
    expect(main().getByRole('heading', { level: 1, name: second.text })).toBeInTheDocument();

    fireEvent.click(main().getByRole('button', { name: 'Předchozí' }));

    expect(main().getByRole('heading', { level: 1, name: first.text })).toBeInTheDocument();
    expect(main().getByText('1. otázka · prohlížíš historii')).toBeInTheDocument();
    expect(main().getByRole('heading', { name: 'Komentář' })).toBeInTheDocument();
    fireEvent.keyDown(window, { key: key(first, (first.correct + 1) % 4) });
    fireEvent.keyDown(window, { key: 'ArrowRight' });

    expect(main().getByRole('heading', { level: 1, name: second.text })).toBeInTheDocument();
    expect(main().queryByRole('heading', { name: 'Komentář' })).not.toBeInTheDocument();
    expect(main().getByText('1 z 1 správně')).toBeInTheDocument();
    expect(await db.answers.count()).toBe(1);
  });

  it('excludes a question of the history and stays on it', async () => {
    const [first] = questions as [Question];
    renderAt('/kviz');
    await start();
    fireEvent.keyDown(window, { key: key(first, first.correct) });
    fireEvent.keyDown(window, { key: 'Enter' });
    fireEvent.keyDown(window, { key: 'ArrowLeft' });

    fireEvent.click(screen.getByRole('button', { name: 'Vyřadit z testování' }));
    const dialog = screen.getByRole('dialog', { name: 'Vyřadit otázku z testování?' });
    fireEvent.click(within(dialog).getByRole('button', { name: 'Vyřadit' }));

    expect(main().getByRole('heading', { level: 1, name: first.text })).toBeInTheDocument();
    await waitFor(async () => {
      expect(await db.exclusions.get(first.id)).toBeDefined();
    });
  });

  it('ends a quiz without an answer back at the setup', async () => {
    renderAt('/kviz');
    await start();

    fireEvent.click(screen.getByRole('button', { name: 'Ukončit kvíz' }));

    expect(await screen.findByRole('button', { name: 'Spustit kvíz' })).toBeInTheDocument();
    expect(await db.runningQuizzes.count()).toBe(0);
    expect(await db.quizResults.count()).toBe(0);
  });

  it('ends a quiz into its result, practises its mistakes and lists both', async () => {
    const [first, second] = questions as [Question, Question];
    renderAt('/kviz');
    await start();
    fireEvent.keyDown(window, { key: key(first, (first.correct + 1) % 4) });
    fireEvent.keyDown(window, { key: 'Enter' });
    fireEvent.keyDown(window, { key: key(second, second.correct) });

    fireEvent.click(screen.getByRole('button', { name: 'Ukončit kvíz' }));

    expect(await screen.findByRole('heading', { level: 1, name: 'Výsledek kvízu' })).toBeInTheDocument();
    expect(screen.getByText('Chybné odpovědi (1)')).toBeInTheDocument();
    expect(screen.getByText(first.text)).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Procvičit chyby z tohoto kola' }));

    expect(await main().findByRole('heading', { level: 1, name: first.text })).toBeInTheDocument();
    expect(main().getByText(/chyby z kola$/)).toBeInTheDocument();
    // The quiz comes from the database, so its key listener may be added after the heading shows.
    await waitFor(() => {
      fireEvent.keyDown(window, { key: key(first, first.correct) });
      expect(main().getByRole('button', { name: /Další otázka/ })).toBeInTheDocument();
    });
    fireEvent.keyDown(window, { key: 'Enter' });
    expect(await screen.findByText(exhaustedText)).toBeInTheDocument();
    fireEvent.click(screen.getByRole('link', { name: 'Nový kvíz' }));

    const past = await screen.findByRole('region', { name: 'Poslední kvízy' });
    expect(within(past).getAllByRole('link')).toHaveLength(2);
    expect(within(past).getByText('Chyby z kola')).toBeInTheDocument();
  });
});
