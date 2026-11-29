import { useId } from 'react';
import styles from './EqCountList.module.css';

/** Labelled rows, each with its `count` at the end. */
export function EqCountList({ title, rows }: { title: string; rows: { label: string; count: number }[] }) {
  const titleId = useId();
  return (
    <section aria-labelledby={titleId} className={styles.section}>
      <h2 id={titleId} className={styles.title}>
        {title}
      </h2>
      <ul className={styles.rows}>
        {rows.map((row) => (
          <li key={row.label} className={styles.row}>
            {row.label}
            <span className={styles.count}>{row.count}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
