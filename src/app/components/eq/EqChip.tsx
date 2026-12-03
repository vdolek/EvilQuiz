import type { ReactNode } from 'react';
import { EqIcon } from './EqIcon';
import styles from './EqChip.module.css';

/** `short` replaces the text on mobile; the `warning`, `excluded` and `hard` tones carry their icon. */
export function EqChip({
  children,
  short,
  tone = 'neutral',
}: {
  children: ReactNode;
  short?: string;
  tone?: 'neutral' | 'warning' | 'excluded' | 'hard';
}) {
  return (
    <span className={[styles.chip, styles[tone]].join(' ')}>
      {tone === 'warning' && <EqIcon name="warning" size="xs" />}
      {tone === 'excluded' && <EqIcon name="ban" size="xs" />}
      {tone === 'hard' && <EqIcon name="flame" size="xs" filled />}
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
