import type { ReactNode } from 'react';
import styles from './EqFilterBar.module.css';

/** Filters in a row on desktop; on mobile the `toggle` takes their place and they show only while `open`. */
export function EqFilterBar({
  id,
  open,
  toggle,
  children,
}: {
  id: string;
  open: boolean;
  toggle: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className={styles.bar}>
      <div className={styles.toggle}>{toggle}</div>
      <section id={id} aria-label="Filtry" className={[styles.filters, open && styles.open].filter(Boolean).join(' ')}>
        {children}
      </section>
    </div>
  );
}
