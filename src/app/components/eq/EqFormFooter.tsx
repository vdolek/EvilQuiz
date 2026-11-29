import type { ReactNode } from 'react';
import styles from './EqFormFooter.module.css';

/** The end of a form: the submit button, full width on mobile, with a desktop-only `hint` beside it. */
export function EqFormFooter({ hint, children }: { hint: ReactNode; children: ReactNode }) {
  return (
    <div className={styles.footer}>
      <span className={styles.hint}>{hint}</span>
      {children}
    </div>
  );
}
