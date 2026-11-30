import { useId, type ReactNode } from 'react';
import styles from './EqActionCard.module.css';

/** A card under a label with a short text and one full-width `action` below it. */
export function EqActionCard({ title, action, children }: { title: string; action: ReactNode; children: ReactNode }) {
  const titleId = useId();
  return (
    <section aria-labelledby={titleId} className={styles.card}>
      <h2 id={titleId} className={styles.title}>
        {title}
      </h2>
      <p className={styles.text}>{children}</p>
      {action}
    </section>
  );
}
