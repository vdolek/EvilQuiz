import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { createMemoryRouter, RouterProvider } from 'react-router';
import { describe, expect, it } from 'vitest';
import { addAnswers } from '@/data/answers';
import { excludeQuestion } from '@/data/exclusions';
import { markHard } from '@/data/hardQuestions';
import { routes } from '@/shell/routes';

function renderAt(path: string) {
  render(<RouterProvider router={createMemoryRouter(routes, { initialEntries: [path] })} />);
}

describe('QuestionsPage', () => {
  it('lists every question', async () => {
    renderAt('/otazky');

    expect(await screen.findByRole('heading', { level: 1, name: 'Otázky' })).toBeInTheDocument();
    expect(screen.getByRole('status')).toHaveTextContent('Nalezeno 770 otázek');
  });

  it('searches the text and the options regardless of case and diacritics', async () => {
    renderAt('/otazky?q=ZASTUPITELSTVI');
    const folded = (await screen.findByRole('status')).textContent;
    const answer = screen.getByRole('link', { name: /Kárným soudem ve věcech státních zástupců je:/ });

    expect(answer).toHaveTextContent('Odpověď: „kárný senát při Nejvyšším státním zastupitelství“');

    fireEvent.change(screen.getByRole('searchbox', { name: 'Hledat v otázkách a odpovědích' }), {
      target: { value: 'zastupitelství' },
    });

    expect(screen.getByRole('status')).toHaveTextContent(folded);
    expect(screen.getByRole('status')).not.toHaveTextContent('Nalezeno 0 otázek');
  });

  it('requires every searched word', async () => {
    renderAt('/otazky?q=kárným zastupitelství');

    expect(
      await screen.findByRole('link', { name: /Kárným soudem ve věcech státních zástupců je:/ }),
    ).toBeInTheDocument();
    expect(screen.queryByRole('link', { name: /Role státního zastupitelství/ })).not.toBeInTheDocument();
  });

  it('combines the category, test and warning filters', async () => {
    renderAt('/otazky');

    fireEvent.click(await screen.findByRole('checkbox', { name: /Obecné znalosti/ }));
    expect(screen.getByRole('status')).toHaveTextContent('Nalezeno 140 otázek');

    fireEvent.change(screen.getByRole('combobox', { name: 'Test' }), { target: { value: '2026-03' } });
    expect(screen.getByRole('status')).toHaveTextContent('Nalezeno 10 otázek');

    fireEvent.click(screen.getByRole('checkbox', { name: 'Jen s upozorněním Pozor' }));
    expect(screen.getByRole('status')).toHaveTextContent('Nalezena 1 otázka');

    fireEvent.click(screen.getByRole('button', { name: 'Zrušit filtry' }));
    expect(screen.getByRole('status')).toHaveTextContent('Nalezeno 770 otázek');
  });

  it('filters by the last answer to each question', async () => {
    await addAnswers([
      { questionId: '80b61a61', chosen: 0, correct: false, mode: 'quiz' },
      { questionId: 'b948ce1e', chosen: 0, correct: true, mode: 'quiz' },
    ]);
    await addAnswers([{ questionId: '80b61a61', chosen: 1, correct: true, mode: 'quiz' }]);
    renderAt('/otazky');

    fireEvent.click(await screen.findByRole('radio', { name: 'Naposledy správně' }));
    await waitFor(() => {
      expect(screen.getByRole('status')).toHaveTextContent('Nalezeny 2 otázky');
    });
    expect(screen.getByRole('link', { name: /Čas náleží v rámci skutkové podstaty do:/ })).toHaveTextContent('Správně');

    fireEvent.click(screen.getByRole('radio', { name: 'Naposledy špatně' }));
    expect(screen.getByRole('status')).toHaveTextContent('Nalezeno 0 otázek');

    fireEvent.click(screen.getByRole('radio', { name: 'Nezodpovězené' }));
    expect(screen.getByRole('status')).toHaveTextContent('Nalezeno 768 otázek');
  });

  it('filters by exclusion from testing', async () => {
    await excludeQuestion('079a98b8');
    renderAt('/otazky?testovani=vyrazene');

    expect(await screen.findByRole('status'), 'no count before the exclusions load').not.toHaveTextContent(
      'Nalezeno 0 otázek',
    );
    await waitFor(() => {
      expect(screen.getByRole('status')).toHaveTextContent('Nalezena 1 otázka');
    });
    expect(screen.getByRole('link', { name: /Samosoudce okresního soudu/ })).toHaveTextContent('Vyřazená');

    fireEvent.click(screen.getByRole('radio', { name: 'Jen v testování' }));

    expect(screen.getByRole('status')).toHaveTextContent('Nalezeno 769 otázek');
  });

  it('filters the hard questions', async () => {
    await markHard('079a98b8', true);
    renderAt('/otazky');

    fireEvent.click(await screen.findByRole('radio', { name: /Jen těžké/ }));

    await waitFor(() => {
      expect(screen.getByRole('status')).toHaveTextContent('Nalezena 1 otázka');
    });
    expect(screen.getByRole('link', { name: /Samosoudce okresního soudu/ })).toHaveTextContent('Těžká');
  });
});
