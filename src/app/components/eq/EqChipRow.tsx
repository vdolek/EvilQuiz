import type { ReactNode } from 'react';
import styles from './EqChipRow.module.css';

export function EqChipRow({ children }: { children: ReactNode }) {
  return <div className={styles.row}>{children}</div>;
}
