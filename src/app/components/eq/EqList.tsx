import type { ReactNode } from 'react';
import styles from './EqList.module.css';

export function EqList({ children }: { children: ReactNode }) {
  return <ul className={styles.list}>{children}</ul>;
}
