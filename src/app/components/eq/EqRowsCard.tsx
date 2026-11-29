import { useId, type ReactNode } from 'react';
import styles from './EqRowsCard.module.css';

/** A card of `EqRow` rows under a label. */
export function EqRowsCard({ title, children }: { title: string; children: ReactNode }) {
  const titleId = useId();
  return (
    <section aria-labelledby={titleId} className={styles.card}>
      <h2 id={titleId} className={styles.title}>
        {title}
      </h2>
      <ul className={styles.rows}>{children}</ul>
    </section>
  );
}
