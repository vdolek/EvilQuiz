import { fireEvent, render, screen, within } from '@testing-library/react';
import { createMemoryRouter, RouterProvider } from 'react-router';
import { describe, expect, it } from 'vitest';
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
  });

  it('returns to the list with its search', async () => {
    renderAt('/otazky?q=kárným');

    fireEvent.click(await screen.findByRole('link', { name: /Kárným soudem ve věcech státních zástupců je:/ }));
    fireEvent.click(await within(screen.getByRole('main')).findByRole('link', { name: 'Zpět na otázky' }));

    expect(await screen.findByRole('searchbox', { name: 'Hledat v otázkách a odpovědích' })).toHaveValue('kárným');
  });
});
