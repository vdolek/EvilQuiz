import type { ReactNode } from 'react';
import styles from './EqActionBar.module.css';

/**
 * The actions of a running session, fixed to the bottom on mobile. `next` holds the forward button:
 * above the tab bar on mobile, at the end on desktop. `pager` holds two: over the hidden tab bar on
 * mobile, at the ends of a divided row on desktop. `start` stays in the page, centred on mobile and
 * at the start of the row on desktop. `back` takes the first half of the mobile bar; on desktop it
 * goes before `children`, or to the start of the row with a `hint`, which shows centred on desktop only.
 */
export function EqActionBar({
  variant,
  start,
  back,
  hint,
  children,
}: {
  variant: 'next' | 'pager';
  start?: ReactNode;
  back?: ReactNode;
  hint?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <div className={[styles.slot, styles[variant], hint !== undefined && styles.hinted].filter(Boolean).join(' ')}>
      {start !== undefined && <div className={styles.start}>{start}</div>}
      <div className={[styles.bar, back !== undefined && styles.split].filter(Boolean).join(' ')}>
        {back}
        {hint !== undefined && <p className={styles.hint}>{hint}</p>}
        {children}
      </div>
    </div>
  );
}
