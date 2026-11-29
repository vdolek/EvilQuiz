import type { ReactNode } from 'react';
import styles from './EqChoiceList.module.css';

/** The options of a question as `EqChoice`s; `revealed` once right and wrong show. */
export function EqChoiceList({ children, revealed = false }: { children: ReactNode; revealed?: boolean }) {
  return <ol className={[styles.list, revealed && styles.revealed].filter(Boolean).join(' ')}>{children}</ol>;
}
