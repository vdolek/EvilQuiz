import type { ReactNode } from 'react';
import styles from './EqOverviewLayout.module.css';

/** The overview: `progress` beside the `actions` card on desktop, the `categories` and a `note` below. */
export function EqOverviewLayout({
  header,
  progress,
  actions,
  categories,
  note,
}: {
  header: ReactNode;
  progress: ReactNode;
  actions: ReactNode;
  categories: ReactNode;
  note: string;
}) {
  return (
    <div className={styles.layout}>
      <div className={styles.header}>{header}</div>
      <div className={styles.progress}>{progress}</div>
      <nav className={styles.actions} aria-label="Procvičování">
        {actions}
      </nav>
      <div className={styles.categories}>{categories}</div>
      <p className={styles.note}>{note}</p>
    </div>
  );
}
