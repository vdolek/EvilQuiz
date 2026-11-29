import { useId, type ReactNode } from 'react';
import styles from './EqRowsCard.module.css';

/** A card of `EqRow` or `EqAnswerRow` rows under a label, with a muted `detail` beside it. */
export function EqRowsCard({ title, detail, children }: { title: string; detail?: string; children: ReactNode }) {
  const titleId = useId();
  return (
    <section aria-labelledby={titleId} className={styles.card}>
      <div className={styles.head}>
        <h2 id={titleId} className={styles.title}>
          {title}
        </h2>
        {detail !== undefined && <span className={styles.detail}>{detail}</span>}
      </div>
      <ul className={styles.rows}>{children}</ul>
    </section>
  );
}
