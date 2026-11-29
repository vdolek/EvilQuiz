import type { ReactNode } from 'react';
import styles from './EqPageHeader.module.css';

export function EqPageHeader({
  title,
  description,
  descriptionOnDesktopOnly = false,
}: {
  title: string;
  description?: ReactNode;
  descriptionOnDesktopOnly?: boolean;
}) {
  return (
    <header className={styles.header}>
      <h1 className={styles.title}>{title}</h1>
      {description !== undefined && (
        <p className={[styles.description, descriptionOnDesktopOnly && styles.desktopOnly].filter(Boolean).join(' ')}>
          {description}
        </p>
      )}
    </header>
  );
}
