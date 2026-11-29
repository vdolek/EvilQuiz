import type { ReactNode } from 'react';
import { EqIcon } from './EqIcon';
import styles from './EqVerdict.module.css';

/** Says whether the answer was right; `aside` shows at its end on desktop. */
export function EqVerdict({ right, children, aside }: { right: boolean; children: string; aside?: ReactNode }) {
  return (
    <div role="status" className={[styles.verdict, right ? styles.right : styles.wrong].join(' ')}>
      <EqIcon name={right ? 'check' : 'close'} size="verdict" bold />
      {children}
      {aside !== undefined && <span className={styles.aside}>{aside}</span>}
    </div>
  );
}
