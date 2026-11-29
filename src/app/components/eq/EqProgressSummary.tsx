import { useId, type ReactNode } from 'react';
import styles from './EqProgressSummary.module.css';

/** A card of the large `value` of `max` with its bar, and smaller `stats` below. */
export function EqProgressSummary({
  title,
  value,
  max,
  of,
  stats,
}: {
  title: string;
  value: number;
  max: number;
  of: string;
  stats: { value: string; label: ReactNode }[];
}) {
  const titleId = useId();
  return (
    <section aria-labelledby={titleId} className={styles.card}>
      <h2 id={titleId} className={styles.title}>
        {title}
      </h2>
      <p className={styles.figure}>
        <span className={styles.value}>{value}</span>
        <span className={styles.of}>{of}</span>
      </p>
      <progress className={styles.bar} value={value} max={max} aria-label={of} />
      <ul className={styles.stats}>
        {stats.map((stat, index) => (
          <li key={index} className={styles.stat}>
            <span className={styles.statValue}>{stat.value}</span>
            <span className={styles.statLabel}>{stat.label}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
