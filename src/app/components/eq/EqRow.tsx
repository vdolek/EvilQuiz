import type { ReactNode } from 'react';
import styles from './EqRow.module.css';

/** A row of `EqRowsCard`: the content and a muted `end`. */
export function EqRow({ children, end }: { children: ReactNode; end: ReactNode }) {
  return (
    <li className={styles.row}>
      <span>{children}</span>
      <span className={styles.end}>{end}</span>
    </li>
  );
}
