import type { ReactNode } from 'react';
import { fold } from '@/content/search';
import styles from './EqHighlight.module.css';

/** Marks every occurrence of the folded `words` in `text`, ignoring case and diacritics. */
export function EqHighlight({ text, words }: { text: string; words: string[] }) {
  // Folds char by char, so that each folded char knows the span of `text` it comes from.
  let folded = '';
  const sources: [number, number][] = [];
  let index = 0;
  for (const char of text) {
    const part = fold(char);
    folded += part;
    for (const span of Array.from(part, (): [number, number] => [index, index + char.length])) {
      sources.push(span);
    }
    index += char.length;
  }

  const marked = new Array<boolean>(text.length).fill(false);
  for (const word of words) {
    for (let at = folded.indexOf(word); at !== -1; at = folded.indexOf(word, at + 1)) {
      for (const [start, end] of sources.slice(at, at + word.length)) {
        marked.fill(true, start, end);
      }
    }
  }

  const parts: ReactNode[] = [];
  let start = 0;
  for (let end = 1; end <= text.length; end++) {
    if (end === text.length || marked[end] !== marked[start]) {
      const part = text.slice(start, end);
      parts.push(
        marked[start] ? (
          <mark key={start} className={styles.mark}>
            {part}
          </mark>
        ) : (
          part
        ),
      );
      start = end;
    }
  }
  return parts;
}
