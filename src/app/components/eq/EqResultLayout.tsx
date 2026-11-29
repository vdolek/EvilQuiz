import type { ReactNode } from 'react';
import styles from './EqResultLayout.module.css';

/**
 * A result page: `header` with `actions` beside it on desktop, below `score` on mobile, where the
 * primary action, last in `actions`, comes first; then `breakdown` and `review`.
 */
export function EqResultLayout({
  header,
  actions,
  score,
  breakdown,
  review,
}: {
  header: ReactNode;
  actions: ReactNode;
  score: ReactNode;
  breakdown: ReactNode;
  review: ReactNode;
}) {
  return (
    <div className={styles.layout}>
      <div className={styles.header}>{header}</div>
      <div className={styles.actions}>{actions}</div>
      <div className={styles.score}>{score}</div>
      <div className={styles.breakdown}>{breakdown}</div>
      <div className={styles.review}>{review}</div>
    </div>
  );
}
