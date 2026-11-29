import type { ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { useOutletContext } from 'react-router';
import styles from './EqMobileHeader.module.css';

/**
 * Replaces the mobile app header while a session runs: `title` and `detail`, `end` beside them,
 * an optional row `below`. `hidesTabs` hides the tab bar.
 */
export function EqMobileHeader({
  title,
  detail,
  end,
  below,
  hidesTabs = false,
}: {
  title: string;
  detail?: ReactNode;
  end: ReactNode;
  below?: ReactNode;
  hidesTabs?: boolean;
}) {
  const slot = useOutletContext<HTMLElement | undefined>();
  if (slot === undefined) {
    return null;
  }
  return createPortal(
    <div className={styles.header} data-eq-hides-tabs={hidesTabs || undefined}>
      <div className={styles.row}>
        <div className={styles.titles}>
          <span className={styles.title}>{title}</span>
          {detail !== undefined && <span className={styles.detail}>{detail}</span>}
        </div>
        {end}
      </div>
      {below !== undefined && <div className={styles.below}>{below}</div>}
    </div>,
    slot,
  );
}
