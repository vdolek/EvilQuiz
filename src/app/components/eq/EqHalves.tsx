import type { ReactNode } from 'react';
import styles from './EqHalves.module.css';

/** Two equal columns on desktop, stacked on mobile. */
export function EqHalves({ children }: { children: ReactNode }) {
  return <div className={styles.halves}>{children}</div>;
}
