import type { ReactNode } from 'react';
import styles from './EqHint.module.css';

/** A muted note; `centered` centres it, `small` is the smaller, airier text, `only` limits it to a viewport. */
export function EqHint({
  children,
  centered = false,
  small = false,
  only,
}: {
  children: ReactNode;
  centered?: boolean;
  small?: boolean;
  only?: 'mobile' | 'desktop';
}) {
  return (
    <p
      className={[styles.hint, centered && styles.centered, small && styles.small, only && styles[only]]
        .filter(Boolean)
        .join(' ')}
    >
      {children}
    </p>
  );
}
