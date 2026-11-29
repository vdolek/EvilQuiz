import type { ReactNode } from 'react';
import styles from './EqNarrow.module.css';

/** A narrow centred column; `session` spaces a running quiz more tightly on desktop. */
export function EqNarrow({ children, session = false }: { children: ReactNode; session?: boolean }) {
  return <div className={[styles.narrow, session && styles.session].filter(Boolean).join(' ')}>{children}</div>;
}
