import type { ReactNode } from 'react';
import { EqIcon, type EqIconName } from './EqIcon';
import styles from './EqCardTitle.module.css';

export function EqCardTitle({ icon, children }: { icon: EqIconName; children: ReactNode }) {
  return (
    <h2 className={styles.title}>
      <EqIcon name={icon} size="lg" />
      {children}
    </h2>
  );
}
