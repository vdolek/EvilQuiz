import type { ReactNode } from 'react';
import styles from './EqActionBar.module.css';

/**
 * The actions of a running session, fixed to the bottom on mobile. `next` holds the forward button:
 * above the tab bar on mobile, at the end on desktop. `pager` holds two: over the hidden tab bar on
 * mobile, at the ends of a divided row on desktop. `back` takes the first half of the mobile bar and
 * the start of the desktop row; a `hint` shows centred on desktop only.
 */
export function EqActionBar({
  variant,
  back,
  hint,
  children,
}: {
  variant: 'next' | 'pager';
  back?: ReactNode;
  hint?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <div className={[styles.slot, styles[variant], hint !== undefined && styles.hinted].filter(Boolean).join(' ')}>
      <div className={[styles.bar, back !== undefined && styles.split].filter(Boolean).join(' ')}>
        {back}
        {hint !== undefined && <p className={styles.hint}>{hint}</p>}
        {children}
      </div>
    </div>
  );
}
