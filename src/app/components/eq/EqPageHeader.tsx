import type { ReactNode } from 'react';
import styles from './EqPageHeader.module.css';

/** `action` sits beside the title; with it the mobile description wraps below both in smaller text. */
export function EqPageHeader({
  title,
  description,
  descriptionOnDesktopOnly = false,
  action,
}: {
  title: string;
  description?: ReactNode;
  descriptionOnDesktopOnly?: boolean;
  action?: ReactNode;
}) {
  return (
    <header className={[styles.header, action !== undefined && styles.withAction].filter(Boolean).join(' ')}>
      <h1 className={styles.title}>{title}</h1>
      {description !== undefined && (
        <p className={[styles.description, descriptionOnDesktopOnly && styles.desktopOnly].filter(Boolean).join(' ')}>
          {description}
        </p>
      )}
      {action !== undefined && <div className={styles.action}>{action}</div>}
    </header>
  );
}
