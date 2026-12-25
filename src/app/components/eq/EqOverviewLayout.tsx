import type { ReactNode } from 'react';
import styles from './EqOverviewLayout.module.css';

/** The overview: `progress` beside the `actions` card on desktop, the `categories` and a `note` with the `version` below. */
export function EqOverviewLayout({
  header,
  progress,
  actions,
  categories,
  note,
  version,
}: {
  header: ReactNode;
  progress: ReactNode;
  actions: ReactNode;
  categories: ReactNode;
  note: string;
  version: ReactNode;
}) {
  return (
    <div className={styles.layout}>
      <div className={styles.header}>{header}</div>
      <div className={styles.progress}>{progress}</div>
      <nav className={styles.actions} aria-label="Procvičování">
        {actions}
      </nav>
      <div className={styles.categories}>{categories}</div>
      <div className={styles.note}>
        <p>{note}</p>
        {version}
      </div>
    </div>
  );
}
