import { Link } from 'react-router';
import { EqDateTime } from './EqDateTime';
import { EqIcon } from './EqIcon';
import styles from './EqTestRun.module.css';

/** One practice test of `EqTestRuns`: when, how long, the score against the pass mark; the row links to its result. */
export function EqTestRun({
  to,
  at,
  time,
  score,
  max,
  passed,
}: {
  to: string;
  at: number;
  time: string;
  score: number;
  max: number;
  passed: boolean;
}) {
  return (
    <li className={styles.item}>
      <Link to={to} className={styles.row}>
        <span className={styles.when}>
          <span className={styles.date}>
            <EqDateTime at={at} />
          </span>
          <span className={styles.time}>čas {time}</span>
        </span>
        <span className={styles.track}>
          <progress className={styles.bar} value={score} max={max} aria-label="Body" />
          <span className={styles.mark} />
        </span>
        <span className={styles.score}>{`${String(score)} / ${String(max)}`}</span>
        <span className={[styles.badge, passed ? styles.passed : styles.failed].join(' ')}>
          <EqIcon name={passed ? 'check' : 'close'} size="xs" bold />
          {passed ? 'Nad hranicí' : 'Pod hranicí'}
        </span>
        <span className={styles.chevron}>
          <EqIcon name="chevronRight" size="lg" />
        </span>
      </Link>
    </li>
  );
}
