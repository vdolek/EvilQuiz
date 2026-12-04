import { Link } from 'react-router';
import { EqDateTime } from './EqDateTime';
import { EqIcon } from './EqIcon';
import styles from './EqTestRun.module.css';

/**
 * One run of `EqTestRuns`: when, its `detail`, the score, against the pass mark where `tone` is not
 * `neutral`, and its `badge`; the row links to its result.
 */
export function EqTestRun({
  to,
  at,
  detail,
  score,
  max,
  tone,
  badge,
}: {
  to: string;
  at: number;
  detail: string;
  score: number;
  max: number;
  tone: 'passed' | 'failed' | 'neutral';
  badge: string;
}) {
  return (
    <li className={styles.item}>
      <Link to={to} className={styles.row}>
        <span className={styles.when}>
          <span className={styles.date}>
            <EqDateTime at={at} />
          </span>
          <span className={styles.time}>{detail}</span>
        </span>
        <span className={styles.track}>
          <progress className={styles.bar} value={score} max={max} aria-label="Body" />
          {tone !== 'neutral' && <span className={styles.mark} />}
        </span>
        <span className={styles.score}>{`${String(score)} / ${String(max)}`}</span>
        <span className={[styles.badge, styles[tone]].join(' ')}>
          {tone !== 'neutral' && <EqIcon name={tone === 'passed' ? 'check' : 'close'} size="xs" bold />}
          {badge}
        </span>
        <span className={styles.chevron}>
          <EqIcon name="chevronRight" size="lg" />
        </span>
      </Link>
    </li>
  );
}
