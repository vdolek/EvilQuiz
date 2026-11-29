import type { ReactNode } from 'react';
import styles from './EqReviewList.module.css';

/** A card of `EqReviewItem`s under a label, with `more` below them. */
export function EqReviewList({ title, children, more }: { title: string; children: ReactNode; more: ReactNode }) {
  return (
    <section className={styles.card} aria-label={title}>
      <h2 className={styles.title}>{title}</h2>
      <ul className={styles.items}>{children}</ul>
      <div className={styles.more}>{more}</div>
    </section>
  );
}
