import { build } from '@/build';
import { errorReport, isUnexpected, type ErrorReport } from '@/shell/errorReport';

// The one error the dialog shows; a further one does not replace it (the console still has it).
let current: ErrorReport | null = null;
const listeners = new Set<() => void>();

function set(report: ErrorReport | null) {
  current = report;
  listeners.forEach((listener) => {
    listener();
  });
}

export function showUnexpectedError(error: unknown) {
  if (current === null && isUnexpected(error)) {
    set(
      errorReport(error, {
        path: window.location.pathname,
        at: new Date(),
        version: build.version,
        userAgent: navigator.userAgent,
      }),
    );
  }
}

export function dismissUnexpectedError() {
  set(null);
}

export const unexpectedError = {
  subscribe: (listener: () => void) => {
    listeners.add(listener);
    return () => {
      listeners.delete(listener);
    };
  },
  get: () => current,
};

/** Shows the errors and rejected promises nothing else caught. */
export function listenForUnexpectedErrors() {
  window.addEventListener('error', (event) => {
    // No error object: a script of another origin or a notice of the browser.
    if (event.error !== null && event.error !== undefined) {
      showUnexpectedError(event.error);
    }
  });
  window.addEventListener('unhandledrejection', (event) => {
    showUnexpectedError(event.reason);
  });
}
