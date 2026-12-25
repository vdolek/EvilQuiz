import { fireEvent, render, screen, within } from '@testing-library/react';
import { createMemoryRouter, RouterProvider } from 'react-router';
import { describe, expect, it } from 'vitest';
import { addAnswers } from '@/data/answers';
import { routes } from '@/shell/routes';

function renderAt(path: string) {
  render(<RouterProvider router={createMemoryRouter(routes, { initialEntries: [path] })} />);
}

describe('HomePage', () => {
  it('shows no success rate before the first answer', async () => {
    renderAt('/');

    expect(await screen.findByRole('heading', { level: 1, name: 'Přehled' })).toBeInTheDocument();
    const categories = within(screen.getByRole('table', { name: 'Podle kategorií' }));
    expect(categories.getByRole('row', { name: /^Trestní právo/ })).toHaveTextContent(/–$/);
    expect(screen.queryByText(/^Nejslabší/)).not.toBeInTheDocument();
  });

  it('shows the success rate of each category and the weakest one', async () => {
    await addAnswers([
      { questionId: '80b61a61', chosen: 1, correct: true, mode: 'quiz' },
      { questionId: 'b948ce1e', chosen: 1, correct: false, mode: 'quiz' },
      { questionId: 'e8ccca8a', chosen: 0, correct: true, mode: 'test' },
    ]);
    renderAt('/');

    expect(await screen.findByText('Nejslabší: Civilní právo, 50 %')).toBeInTheDocument();
    const categories = within(screen.getByRole('table', { name: 'Podle kategorií' }));
    expect(categories.getByRole('row', { name: /^Trestní právo/ })).toHaveTextContent(/100 %$/);
    expect(screen.getByRole('link', { name: /^Opakovat chyby/ })).toHaveTextContent(
      '1 otázka s chybnou poslední odpovědí',
    );
  });

  it('opens the details of the build from the version', async () => {
    renderAt('/');

    fireEvent.click(await screen.findByRole('button', { name: 'Verze 0.0.0' }));

    expect(screen.getByRole('dialog', { name: 'O aplikaci' })).toHaveTextContent('0.0.0');
  });
});
