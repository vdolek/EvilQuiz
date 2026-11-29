import type { ReactNode } from 'react';
import styles from './EqStatRow.module.css';

export function EqStatRow({ children }: { children: ReactNode }) {
  return <div className={styles.row}>{children}</div>;
}
