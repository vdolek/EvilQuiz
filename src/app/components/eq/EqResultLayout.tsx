import type { ReactNode } from 'react';
import styles from './EqResultLayout.module.css';

/**
 * A result page: `header` with `actions` beside it on desktop, below `score` on mobile, where the
 * primary action, last in `actions`, comes first; then `breakdown` and `review`. `notice` sits
 * under `header`.
 */
export function EqResultLayout({
  header,
  notice,
  actions,
  score,
  breakdown,
  review,
}: {
  header: ReactNode;
  notice?: ReactNode;
  actions: ReactNode;
  score: ReactNode;
  breakdown: ReactNode;
  review: ReactNode;
}) {
  return (
    <div className={[styles.layout, notice !== undefined && styles.withNotice].filter(Boolean).join(' ')}>
      <div className={styles.header}>{header}</div>
      {notice !== undefined && <div className={styles.notice}>{notice}</div>}
      <div className={styles.actions}>{actions}</div>
      <div className={styles.score}>{score}</div>
      <div className={styles.breakdown}>{breakdown}</div>
      <div className={styles.review}>{review}</div>
    </div>
  );
}
