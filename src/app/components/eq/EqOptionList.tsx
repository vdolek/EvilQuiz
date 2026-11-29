import type { ReactNode } from 'react';
import styles from './EqOptionList.module.css';

export function EqOptionList({ children }: { children: ReactNode }) {
  return <ol className={styles.list}>{children}</ol>;
}
