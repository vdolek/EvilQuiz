import type { ReactNode } from 'react';
import styles from './EqPanelActions.module.css';

/** Actions at the end of a panel: centred on mobile, at the start on desktop. */
export function EqPanelActions({ children }: { children: ReactNode }) {
  return <div className={styles.actions}>{children}</div>;
}
