import type { ReactNode } from 'react';
import { EqIcon } from './EqIcon';
import styles from './EqChip.module.css';

/** `short` replaces the text on mobile; the `warning` tone carries the warning icon. */
export function EqChip({
  children,
  short,
  tone = 'neutral',
}: {
  children: ReactNode;
  short?: string;
  tone?: 'neutral' | 'warning';
}) {
  return (
    <span className={[styles.chip, styles[tone]].join(' ')}>
      {tone === 'warning' && <EqIcon name="warning" size="xs" />}
      {short === undefined ? (
        children
      ) : (
        <>
          <span className={styles.short}>{short}</span>
          <span className={styles.full}>{children}</span>
        </>
      )}
    </span>
  );
}
