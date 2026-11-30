import { useId, type ReactNode } from 'react';
import styles from './EqTestRuns.module.css';

/** A card of `EqTestRun` rows under a label, with a `summary` beside it and `more` below them. */
export function EqTestRuns({
  title,
  summary,
  children,
  more,
}: {
  title: string;
  summary: string;
  children: ReactNode;
  more: ReactNode;
}) {
  const titleId = useId();
  return (
    <section aria-labelledby={titleId} className={styles.card}>
      <div className={styles.head}>
        <h2 id={titleId} className={styles.title}>
          {title}
        </h2>
        <span className={styles.summary}>{summary}</span>
      </div>
      <div className={styles.list}>
        <ul className={styles.rows}>{children}</ul>
        {more !== false && <div className={styles.more}>{more}</div>}
      </div>
    </section>
  );
}
