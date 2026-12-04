import type { ReactNode } from 'react';
import { EqIcon } from './EqIcon';
import styles from './EqScoreCard.module.css';

/**
 * A score: the `badge` of passing, failing or, `neutral`, of what was scored; `value` large with `of`
 * beside it; a bar with the pass mark and its desktop-only `markLabel` where there is one; a note.
 */
export function EqScoreCard({
  tone,
  badge,
  value,
  max,
  of,
  markLabel,
  children,
}: {
  tone: 'passed' | 'failed' | 'neutral';
  badge: string;
  value: number;
  max: number;
  of: ReactNode;
  markLabel?: string;
  children: ReactNode;
}) {
  return (
    <section className={styles.card} aria-label="Výsledek">
      <span className={[styles.badge, styles[tone]].join(' ')}>
        {tone !== 'neutral' && <EqIcon name={tone === 'passed' ? 'check' : 'close'} size="sm" bold />}
        {badge}
      </span>
      <div className={styles.figure}>
        <span className={styles.value}>{value}</span>
        <span className={styles.of}>{of}</span>
      </div>
      <div className={styles.scale}>
        <div className={styles.track}>
          <progress className={styles.bar} value={value} max={max} aria-label="Body" />
          {markLabel !== undefined && <span className={styles.mark} />}
        </div>
        {markLabel !== undefined && <span className={styles.markLabel}>{markLabel}</span>}
      </div>
      <p className={styles.note}>{children}</p>
    </section>
  );
}
