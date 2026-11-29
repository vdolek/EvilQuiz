import type { ReactNode } from 'react';
import styles from './EqCard.module.css';

export function EqCard({ children }: { children: ReactNode }) {
  return <section className={styles.card}>{children}</section>;
}
