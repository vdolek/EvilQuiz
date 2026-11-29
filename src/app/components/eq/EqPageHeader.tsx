import type { ReactNode } from 'react';
import styles from './EqPageHeader.module.css';

export function EqPageHeader({ title, description }: { title: string; description?: ReactNode }) {
  return (
    <header className={styles.header}>
      <h1 className={styles.title}>{title}</h1>
      {description !== undefined && <p className={styles.description}>{description}</p>}
    </header>
  );
}
