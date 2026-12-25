import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { AppVersion } from '@/shell/AppVersion';

describe('AppVersion', () => {
  it('opens the details of the build and closes them', () => {
    render(<AppVersion onOverview />);

    fireEvent.click(screen.getByRole('button', { name: 'Verze 0.0.0' }));
    expect(screen.getByRole('dialog', { name: 'EvilQuiz' })).toHaveTextContent('Verze 0.0.0');

    fireEvent.click(screen.getByRole('button', { name: 'Zavřít' }));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });
});
