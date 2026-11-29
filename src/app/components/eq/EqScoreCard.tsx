import type { ReactNode } from 'react';
import { EqIcon } from './EqIcon';
import styles from './EqScoreCard.module.css';

/**
 * The score of a test: the `badge` of passing or failing, `value` large with `of` beside it, a bar
 * with the pass mark and its desktop-only `markLabel`, and a note.
 */
export function EqScoreCard({
  passed,
  badge,
  value,
  max,
  of,
  markLabel,
  children,
}: {
  passed: boolean;
  badge: string;
  value: number;
  max: number;
  of: ReactNode;
  markLabel: string;
  children: ReactNode;
}) {
  return (
    <section className={styles.card} aria-label="Výsledek">
      <span className={[styles.badge, passed ? styles.passed : styles.failed].join(' ')}>
        <EqIcon name={passed ? 'check' : 'close'} size="sm" bold />
        {badge}
      </span>
      <div className={styles.figure}>
        <span className={styles.value}>{value}</span>
        <span className={styles.of}>{of}</span>
      </div>
      <div className={styles.scale}>
        <div className={styles.track}>
          <progress className={styles.bar} value={value} max={max} aria-label="Body" />
          <span className={styles.mark} />
        </div>
        <span className={styles.markLabel}>{markLabel}</span>
      </div>
      <p className={styles.note}>{children}</p>
    </section>
  );
}
