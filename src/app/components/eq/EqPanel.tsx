import type { ReactNode } from 'react';
import styles from './EqPanel.module.css';

/** A card on desktop, its content straight on the page on mobile; `form` has the narrower padding. */
export function EqPanel({ children, form = false }: { children: ReactNode; form?: boolean }) {
  return <section className={[styles.panel, form && styles.form].filter(Boolean).join(' ')}>{children}</section>;
}
