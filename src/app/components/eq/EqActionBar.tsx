import type { ReactNode } from 'react';
import styles from './EqActionBar.module.css';

/**
 * The actions of a running session, fixed to the bottom on mobile. `next` holds one button: above
 * the tab bar on mobile, at the end on desktop. `pager` holds two: over the hidden tab bar on mobile,
 * at the ends of a divided row on desktop.
 */
export function EqActionBar({ variant, children }: { variant: 'next' | 'pager'; children: ReactNode }) {
  return (
    <div className={[styles.slot, styles[variant]].join(' ')}>
      <div className={styles.bar}>{children}</div>
    </div>
  );
}
