import type { ReactNode } from 'react';
import styles from './EqQuestionMeta.module.css';

/** The chips of a question, with a desktop-only `label` such as its number before them. */
export function EqQuestionMeta({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className={styles.meta}>
      <span className={styles.label}>{label}</span>
      {children}
    </div>
  );
}
