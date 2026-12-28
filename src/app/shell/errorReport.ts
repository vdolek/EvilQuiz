/** What the dialog for an unexpected error shows and copies. */
export interface ErrorReport {
  rows: { label: string; value: string; code?: boolean }[];
  stack: string;
}

// A lost connection, an aborted fetch and a chunk that could not be fetched keep their own message.
const lostConnection =
  /Failed to fetch|NetworkError when attempting|^Load failed$|dynamically imported module|Importing a module script failed|ResizeObserver loop/i;
const lostNames = new Set(['AbortError', 'TimeoutError', 'NetworkError']);

export function isUnexpected(error: unknown) {
  // The names count on the browser's own exceptions only: Dexie rejects a failed write with an `AbortError` of its own.
  if (error instanceof DOMException) {
    return !lostNames.has(error.name);
  }
  return !(error instanceof Error) || (error.name !== 'ChunkLoadError' && !lostConnection.test(error.message));
}

const browsers: [string, RegExp][] = [
  ['Edge', /(?:Edg|EdgA|EdgiOS)\/(\d+)/],
  ['Firefox', /(?:Firefox|FxiOS)\/(\d+)/],
  ['Chrome', /(?:Chrome|CriOS)\/(\d+)/],
  ['Safari', /Version\/(\d+)\S* (?:Mobile\/\S+ )?Safari\//],
];

const systems: [string, RegExp][] = [
  ['Windows', /Windows/],
  ['Android', /Android/],
  ['iOS', /iPhone|iPad|iPod/],
  ['macOS', /Mac OS X/],
  ['Linux', /Linux/],
];

/** `Chrome 143, Windows`; a user agent it does not know comes back whole. */
export function describeBrowser(userAgent: string) {
  const system = systems.find(([, pattern]) => pattern.test(userAgent))?.[0];
  for (const [name, pattern] of /OPR\/|SamsungBrowser\//.test(userAgent) ? [] : browsers) {
    const version = pattern.exec(userAgent)?.[1];
    if (version !== undefined && system !== undefined) {
      return `${name} ${version}, ${system}`;
    }
  }
  return userAgent;
}

const timeFormat = new Intl.DateTimeFormat('cs', {
  day: 'numeric',
  month: 'numeric',
  year: 'numeric',
  hour: '2-digit',
  minute: '2-digit',
  second: '2-digit',
});

/** Drops `?…` and `#…` of every address; in a stack the line and column after one stay. */
function withoutParameters(text: string, stack = false) {
  return text.replace(/\S+/g, (word) => {
    // Not the question mark that ends a sentence, nor `a?.b` and `#field`.
    const start = word.search(/\?(?=[^.])|(?<=\/.*)#(?=.)/);
    if (start < 0) {
      return word;
    }
    const position = stack ? /:\d+:\d+[),]*$/.exec(word)?.[0] : undefined;
    return word.slice(0, start) + (position ?? '');
  });
}

/** The calls of the stack, without the message Chromium repeats above them. */
function calls(error: unknown) {
  if (!(error instanceof Error) || error.stack === undefined) {
    return '';
  }
  const header = String(error);
  const stack = error.stack.startsWith(header) ? error.stack.slice(header.length) : error.stack;
  return stack
    .split('\n')
    .map((line) => line.trim())
    .filter((line) => line !== '')
    .join('\n');
}

export function errorReport(
  error: unknown,
  { path, at, version, userAgent }: { path: string; at: Date; version: string; userAgent: string },
): ErrorReport {
  const message = error instanceof Error ? `${error.name}: ${error.message}` : String(error);
  return {
    rows: [
      { label: 'Chyba', value: withoutParameters(message), code: true },
      { label: 'Stránka', value: path, code: true },
      { label: 'Čas', value: timeFormat.format(at) },
      { label: 'Verze', value: version },
      { label: 'Prohlížeč', value: describeBrowser(userAgent) },
    ],
    stack: withoutParameters(calls(error), true),
  };
}

export function reportText({ rows, stack }: ErrorReport) {
  const lines = rows.map((row) => `${row.label}: ${row.value}`).join('\n');
  return stack === '' ? lines : `${lines}\n\n${stack}`;
}
