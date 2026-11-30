import type { ReactNode } from 'react';
import styles from './EqActionBar.module.css';

/**
 * The actions of a running session, fixed to the bottom on mobile. `next` holds one button: above
 * the tab bar on mobile, at the end on desktop. `pager` holds two: over the hidden tab bar on mobile,
 * at the ends of a divided row on desktop. `start` stays in the page, centred on mobile and at the
 * start of the row on desktop.
 */
export function EqActionBar({
  variant,
  start,
  children,
}: {
  variant: 'next' | 'pager';
  start?: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className={[styles.slot, styles[variant]].join(' ')}>
      {start !== undefined && <div className={styles.start}>{start}</div>}
      <div className={styles.bar}>{children}</div>
    </div>
  );
}
