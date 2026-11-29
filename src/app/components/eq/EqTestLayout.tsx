import type { ReactNode } from 'react';
import styles from './EqTestLayout.module.css';

/** A running test: the question and, on desktop only, the `aside` card beside it. */
export function EqTestLayout({ children, aside }: { children: ReactNode; aside: ReactNode }) {
  return (
    <div className={styles.layout}>
      <div className={styles.main}>{children}</div>
      <aside className={styles.aside}>{aside}</aside>
    </div>
  );
}
