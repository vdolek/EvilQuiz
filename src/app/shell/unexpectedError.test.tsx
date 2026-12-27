import { act, fireEvent, render, screen } from '@testing-library/react';
import Dexie from 'dexie';
import { createMemoryRouter, RouterProvider } from 'react-router';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { describeBrowser, errorReport, isUnexpected, reportText } from '@/shell/errorReport';
import { ErrorDialog } from '@/shell/ErrorDialog';
import { RouteErrorPage } from '@/shell/RouteErrorPage';
import { dismissUnexpectedError, showUnexpectedError, unexpectedError } from '@/shell/unexpectedError';

afterEach(() => {
  dismissUnexpectedError();
  vi.restoreAllMocks();
});

describe('unexpected errors', () => {
  it('leaves a lost connection, an aborted request and a browser notice alone', () => {
    for (const error of [
      new TypeError('Failed to fetch'),
      new TypeError('Load failed'),
      new DOMException('The user aborted a request.', 'AbortError'),
      new DOMException('signal timed out', 'TimeoutError'),
      new TypeError('Failed to fetch dynamically imported module: /assets/page.js'),
      new Error('ResizeObserver loop completed with undelivered notifications.'),
    ]) {
      expect(isUnexpected(error), error.message).toBe(false);
    }
    for (const error of [new TypeError("Cannot read properties of undefined (reading 'id')"), 'refused', undefined]) {
      expect(isUnexpected(error), String(error)).toBe(true);
    }
  });

  it('reports a write Dexie aborted', () => {
    const full = new DOMException('The quota has been exceeded.', 'QuotaExceededError');

    expect(isUnexpected(new Dexie.AbortError('Transaction aborted', full))).toBe(true);
    expect(isUnexpected(new Dexie.TimeoutError()), 'a Dexie error is not a lost connection').toBe(true);
  });

  it('names the browser and its system, and keeps an unknown user agent whole', () => {
    const agents = {
      'Chrome 143, Windows':
        'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/143.0.0.0 Safari/537.36',
      'Edge 143, macOS':
        'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/143.0.0.0 Safari/537.36 Edg/143.0.0.0',
      'Safari 26, iOS':
        'Mozilla/5.0 (iPhone; CPU iPhone OS 18_6 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/26.0 Mobile/15E148 Safari/604.1',
      'Firefox 146, Linux': 'Mozilla/5.0 (X11; Linux x86_64; rv:146.0) Gecko/20100101 Firefox/146.0',
      'curl/8.5.0': 'curl/8.5.0',
    };
    for (const [name, agent] of Object.entries(agents)) {
      expect(describeBrowser(agent)).toBe(name);
    }
  });

  it('reports the rows as text with the stack last and without URL queries', () => {
    const error = new TypeError('no id');
    error.stack = 'TypeError: no id\n    at Page (https://example.test/assets/index.js?token=secret:41:7)';

    const text = reportText(
      errorReport(error, { path: '/kviz', at: new Date(2026, 11, 27, 23, 4, 12), version: '1.3.0', userAgent: 'x' }),
    );

    expect(text).toBe(
      'Chyba: TypeError: no id\nStránka: /kviz\nČas: 27. 12. 2026 23:04:12\nVerze: 1.3.0\nProhlížeč: x\n\n' +
        'at Page (https://example.test/assets/index.js:41:7)',
    );
  });

  it('drops the parameters of every address in the message and the stack', () => {
    const error = new Error("GET api/x?token=a'secret'(1):10:30 failed? See https://example.test/y#secret");
    error.stack = `${String(error)}\n    at eval (https://example.test/a.js?v=(1)&key=b:3:4), <anonymous>:1:2`;

    const text = reportText(errorReport(error, { path: '/', at: new Date(), version: '1', userAgent: 'x' }));

    expect(text).toContain('Error: GET api/x failed? See https://example.test/y\n');
    expect(text).toContain('at eval (https://example.test/a.js:3:4), <anonymous>:1:2');
    expect(text).not.toMatch(/token|secret|key=/);
  });

  it('keeps the first error while the dialog is open and leaves the query out of the page', () => {
    window.history.replaceState(null, '', '/otazky?hledat=tajne#x');
    showUnexpectedError(new Error('first'));
    showUnexpectedError(new Error('second'));

    expect(unexpectedError.get()?.rows.slice(0, 2)).toMatchObject([{ value: 'Error: first' }, { value: '/otazky' }]);
    dismissUnexpectedError();
    expect(unexpectedError.get(), 'the second error must not open later').toBeNull();
  });

  it('leaves a way out under the dialog for what failed to render', async () => {
    vi.spyOn(console, 'error').mockImplementation(() => undefined);
    function Broken(): never {
      throw new Error('broken page');
    }
    render(<ErrorDialog />);

    await act(async () => {
      render(
        <RouterProvider
          router={createMemoryRouter([{ path: '/', Component: Broken, ErrorBoundary: RouteErrorPage }])}
        />,
      );
      await Promise.resolve();
    });

    expect(screen.getByRole('dialog', { name: 'Něco se pokazilo' })).toBeInTheDocument();
    act(dismissUnexpectedError);
    expect(screen.getByRole('button', { name: 'Načíst stránku znovu' })).toBeInTheDocument();
  });

  it('shows the details when they cannot be copied', async () => {
    // jsdom has no `navigator.clipboard`, the same as a page served over plain HTTP.
    render(<ErrorDialog />);
    act(() => {
      showUnexpectedError(new Error('not copied'));
    });

    fireEvent.click(screen.getByRole('button', { name: 'Kopírovat' }));

    expect(await screen.findByRole('button', { name: 'Nepodařilo se zkopírovat' })).toBeInTheDocument();
    expect(screen.getByText('Error: not copied')).toBeInTheDocument();
  });
});
