import type { ReactNode } from 'react';
import styles from './EqColumns.module.css';

/** The main column and a narrower `aside` beside it on desktop, below it on mobile. */
export function EqColumns({ children, aside }: { children: ReactNode; aside: ReactNode }) {
  return (
    <div className={styles.columns}>
      <div className={styles.column}>{children}</div>
      <div className={styles.column}>{aside}</div>
    </div>
  );
}
