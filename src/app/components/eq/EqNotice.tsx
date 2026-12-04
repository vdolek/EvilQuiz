import type { ReactNode } from 'react';
import { EqIcon } from './EqIcon';
import styles from './EqNotice.module.css';

/** An informational notice: a state the user should know about, not a warning. */
export function EqNotice({ children }: { children: ReactNode }) {
  return (
    <div role="status" className={styles.notice}>
      <EqIcon name="info" size="xl" />
      <span>{children}</span>
    </div>
  );
}
