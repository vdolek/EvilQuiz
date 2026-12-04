import { fireEvent, render, screen, within } from '@testing-library/react';
import { createMemoryRouter, RouterProvider } from 'react-router';
import { describe, expect, it, vi } from 'vitest';
import { addAnswers } from '@/data/answers';
import { db } from '@/data/db';
import { routes } from '@/shell/routes';

function renderAt(path: string) {
  render(<RouterProvider router={createMemoryRouter(routes, { initialEntries: [path] })} />);
}

describe('QuestionPage', () => {
  it('shows the question with its answer, warning, comment, sources and tests', async () => {
    renderAt('/otazky/079a98b8');

    expect(
      await screen.findByRole('heading', {
        level: 1,
        name: 'Samosoudce okresního soudu může uložit trestním příkazem:',
      }),
    ).toBeInTheDocument();
    expect(screen.getByText('trest vyhoštění do pěti let').closest('li')).toHaveTextContent('Správná odpověď');
    expect(screen.getByRole('note', { name: 'Pozor' })).toHaveTextContent('nepodmíněný trest odnětí svobody');
    expect(screen.getByRole('link', { name: /§ 314e odst. 2 zákona č. 141\/1961 Sb./ })).toHaveAttribute(
      'target',
      '_blank',
    );
    const tests = within(screen.getByRole('region', { name: 'Padla v testech' }));
    expect(tests.getAllByRole('listitem').map((row) => row.textContent)).toEqual([
      '5. 9. 2023 · KSZ Plzeňot. 19',
      '6. 2. 2020ot. 19',
    ]);
  });

  it('shows a test known only by its month as the month', async () => {
    renderAt('/otazky/e65019e3');

    expect(await screen.findByText('březen 2026 · MSZ Praha')).toBeInTheDocument();
  });

  it('shows the not found page for an unknown question', async () => {
    renderAt('/otazky/neexistuje');

    expect(await screen.findByRole('heading', { level: 1, name: 'Stránka nenalezena' })).toBeInTheDocument();
    expect(document.title).toBe('Stránka nenalezena · EvilQuiz');
  });

  it('returns to the list with its search', async () => {
    renderAt('/otazky?q=kárným');

    fireEvent.click(await screen.findByRole('link', { name: /Kárným soudem ve věcech státních zástupců je:/ }));
    fireEvent.click(await within(screen.getByRole('main')).findByRole('link', { name: 'Zpět na otázky' }));

    expect(await screen.findByRole('searchbox', { name: 'Hledat v otázkách a odpovědích' })).toHaveValue('kárným');
  });

  it('lists own answers to the question newest first', async () => {
    vi.useFakeTimers({ toFake: ['Date'], now: new Date(2026, 10, 19, 21, 40) });
    await addAnswers([{ questionId: '079a98b8', chosen: 0, correct: false, mode: 'quiz' }]);
    vi.setSystemTime(new Date(2026, 10, 24, 18, 2));
    await addAnswers([
      { questionId: '079a98b8', chosen: 2, correct: true, mode: 'test' },
      { questionId: '80b61a61', chosen: 1, correct: true, mode: 'quiz' },
    ]);
    vi.setSystemTime(new Date(2026, 10, 27, 19, 42));
    await addAnswers([{ questionId: '079a98b8', chosen: 3, correct: false, mode: 'quiz' }]);
    vi.useRealTimers();

    renderAt('/otazky/079a98b8');

    const answers = await screen.findByRole('region', { name: 'Moje odpovědi' });
    expect(answers).toHaveTextContent('1 ze 3 správně');
    expect(
      within(answers)
        .getAllByRole('listitem')
        .map((row) => row.textContent),
    ).toEqual([
      '27. 11. 2026, 19:42ŠpatněKvíz · „trest propadnutí majetku.“',
      '24. 11. 2026, 18:02SprávněCvičný test · „trest vyhoštění do pěti let“',
      '19. 11. 2026, 21:40ŠpatněKvíz · „trest odnětí svobody nepodmíněně“',
    ]);
  });

  it('excludes the question after confirming and returns it to testing', async () => {
    renderAt('/otazky/079a98b8');

    fireEvent.click(await screen.findByRole('button', { name: 'Vyřadit z testování' }));
    fireEvent.click(
      within(screen.getByRole('dialog', { name: 'Vyřadit otázku z testování?' })).getByRole('button', {
        name: 'Vyřadit',
      }),
    );

    expect(await screen.findByText('Vyřazená')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Vrátit do testování' }));

    expect(await screen.findByRole('button', { name: 'Vyřadit z testování' })).toBeInTheDocument();
    expect(screen.queryByText('Vyřazená')).not.toBeInTheDocument();
  });

  it('marks the question as hard and removes the mark', async () => {
    renderAt('/otazky/079a98b8');

    fireEvent.click(await screen.findByRole('button', { pressed: false, name: 'Těžká' }));

    expect(await screen.findByRole('button', { pressed: true, name: 'Těžká' })).toBeInTheDocument();
    expect(await db.hardQuestions.get('079a98b8')).toBeDefined();
    fireEvent.click(screen.getByRole('button', { pressed: true, name: 'Těžká' }));

    expect(await screen.findByRole('button', { pressed: false, name: 'Těžká' })).toBeInTheDocument();
  });
});
