import type { ReactNode } from 'react';
import styles from './EqChoiceList.module.css';

/** The options of a question as `EqChoice`s. */
export function EqChoiceList({ children }: { children: ReactNode }) {
  return <ol className={styles.list}>{children}</ol>;
}
