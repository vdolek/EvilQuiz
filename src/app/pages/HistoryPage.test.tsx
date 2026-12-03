import { fireEvent, render, screen, within } from '@testing-library/react';
import { createMemoryRouter, RouterProvider } from 'react-router';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { addAnswers } from '@/data/answers';
import { db } from '@/data/db';
import { excludeQuestion } from '@/data/exclusions';
import { markHard } from '@/data/hardQuestions';
import { routes } from '@/shell/routes';

function renderAt(path: string) {
  render(<RouterProvider router={createMemoryRouter(routes, { initialEntries: [path] })} />);
}

async function rows() {
  const table = await screen.findByRole('table', { name: 'Odpovědi' });
  return within(table)
    .getAllByRole('link')
    .map((link) => link.textContent);
}

describe('HistoryPage', () => {
  beforeEach(async () => {
    vi.useFakeTimers({ toFake: ['Date'], now: new Date(2026, 9, 1, 9, 30) });
    await addAnswers([{ questionId: '5aea454e', chosen: 1, correct: true, mode: 'test' }]);
    vi.setSystemTime(new Date(2026, 10, 28, 20, 15));
    await addAnswers([{ questionId: 'b948ce1e', chosen: 3, correct: false, mode: 'quiz' }]);
    vi.setSystemTime(new Date(2026, 10, 29, 16, 4));
    await addAnswers([{ questionId: '80b61a61', chosen: 0, correct: false, mode: 'quiz' }]);
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('lists the answers newest first by day', async () => {
    renderAt('/historie');

    expect(await screen.findByRole('heading', { level: 1, name: 'Historie' })).toBeInTheDocument();
    expect(await rows()).toEqual([
      'Čas náleží v rámci skutkové podstaty do:',
      'Osobě neznámého pobytu soud ustanoví:',
      'Hmotným předmětem útoku je:',
    ]);
    const days = within(screen.getByRole('table'))
      .getAllByRole('rowgroup')
      .slice(1)
      .map((day) => within(day).getAllByRole('row')[0]?.textContent);
    expect(days).toEqual(['Dnes, 29. 11. 2026', 'Včera, 28. 11. 2026', '1. 10. 2026']);
  });

  it('narrows the list by category, result and mode', async () => {
    renderAt('/historie');
    await rows();

    fireEvent.change(screen.getByRole('combobox', { name: 'Výsledek' }), { target: { value: 'spravne' } });
    expect(await rows()).toEqual(['Hmotným předmětem útoku je:']);

    fireEvent.change(screen.getByRole('combobox', { name: 'Výsledek' }), { target: { value: 'spatne' } });
    expect(await rows()).toEqual(['Čas náleží v rámci skutkové podstaty do:', 'Osobě neznámého pobytu soud ustanoví:']);

    fireEvent.change(screen.getByRole('combobox', { name: 'Kategorie' }), { target: { value: 'OP' } });
    expect(await rows()).toEqual(['Osobě neznámého pobytu soud ustanoví:']);

    fireEvent.change(screen.getByRole('combobox', { name: 'Režim' }), { target: { value: 'test' } });
    expect(await screen.findByText('Filtrům neodpovídá žádná odpověď.')).toBeInTheDocument();
  });

  it('loads older answers page by page', async () => {
    await addAnswers(
      Array.from({ length: 50 }, () => ({ questionId: '80b61a61', chosen: 1, correct: true, mode: 'quiz' as const })),
    );
    renderAt('/historie');

    expect(await rows()).toHaveLength(50);

    fireEvent.click(screen.getByRole('button', { name: 'Načíst starší' }));

    expect(await rows()).toHaveLength(53);
    expect(screen.queryByRole('button', { name: 'Načíst starší' })).not.toBeInTheDocument();
  });

  it('deletes the whole history after confirming', async () => {
    renderAt('/historie');
    await rows();

    fireEvent.click(screen.getByRole('button', { name: 'Smazat historii' }));
    const dialog = screen.getByRole('dialog', { name: 'Smazat celou historii?' });
    expect(dialog).toHaveTextContent('Smažou se všechny 3 odpovědi');
    fireEvent.click(within(dialog).getByRole('button', { name: 'Zrušit' }));
    expect(await rows()).toHaveLength(3);

    fireEvent.click(screen.getByRole('button', { name: 'Smazat historii' }));
    fireEvent.click(within(screen.getByRole('dialog')).getByRole('button', { name: 'Smazat historii' }));

    expect(await screen.findByText('Zatím tu nejsou žádné odpovědi.')).toBeInTheDocument();
    expect(screen.queryByRole('table')).not.toBeInTheDocument();
  });

  it('returns the excluded questions to testing with the history on request', async () => {
    await excludeQuestion('80b61a61');
    renderAt('/historie');
    await rows();

    fireEvent.click(screen.getByRole('button', { name: 'Smazat historii' }));
    const dialog = within(screen.getByRole('dialog', { name: 'Smazat celou historii?' }));
    const restore = dialog.getByRole('switch', { name: /Vrátit do testování i vyřazené otázky/ });
    expect(restore).not.toBeChecked();
    fireEvent.click(restore);
    fireEvent.click(dialog.getByRole('button', { name: 'Smazat historii' }));

    expect(await screen.findByText('Zatím tu nejsou žádné odpovědi.')).toBeInTheDocument();
    expect(await db.exclusions.count()).toBe(0);
  });

  it('marks the question of a row as hard', async () => {
    renderAt('/historie');
    await rows();
    const [newest] = within(screen.getByRole('table')).getAllByRole('button', { name: 'Těžká otázka' }) as [
      HTMLElement,
    ];

    fireEvent.click(newest);

    expect(await screen.findByRole('button', { pressed: true, name: 'Těžká otázka' })).toBeInTheDocument();
    expect(await db.hardQuestions.get('80b61a61')).toBeDefined();
  });

  it('removes the hard marks with the history on request', async () => {
    await markHard('80b61a61', true);
    renderAt('/historie');
    await rows();

    fireEvent.click(screen.getByRole('button', { name: 'Smazat historii' }));
    const dialog = within(screen.getByRole('dialog', { name: 'Smazat celou historii?' }));
    const clear = dialog.getByRole('switch', { name: /Zrušit i označení těžkých otázek/ });
    expect(clear).not.toBeChecked();
    fireEvent.click(clear);
    fireEvent.click(dialog.getByRole('button', { name: 'Smazat historii' }));

    expect(await screen.findByText('Zatím tu nejsou žádné odpovědi.')).toBeInTheDocument();
    expect(await db.hardQuestions.count()).toBe(0);
  });
});
