import type { ReactNode } from 'react';
import styles from './EqVisible.module.css';

/** Shows its content only on mobile or only on desktop, where the two show different text. */
export function EqVisible({ on, children }: { on: 'mobile' | 'desktop'; children: ReactNode }) {
  return <span className={styles[on]}>{children}</span>;
}
