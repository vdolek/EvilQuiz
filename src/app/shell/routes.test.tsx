import { render, screen } from '@testing-library/react';
import { createMemoryRouter, RouterProvider } from 'react-router';
import { describe, expect, it } from 'vitest';
import { routes } from '@/shell/routes';

function renderAt(path: string) {
  render(<RouterProvider router={createMemoryRouter(routes, { initialEntries: [path] })} />);
}

describe('routes', () => {
  it('renders the home page at the root', async () => {
    renderAt('/');

    expect(await screen.findByRole('heading', { level: 1, name: 'Ahoj světe!' })).toBeInTheDocument();
  });

  it('renders the not found page for an unknown path', async () => {
    renderAt('/neexistuje');

    expect(await screen.findByRole('heading', { level: 1, name: 'Stránka nenalezena' })).toBeInTheDocument();
  });
});
