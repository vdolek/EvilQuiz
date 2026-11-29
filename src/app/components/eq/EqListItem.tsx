import type { ReactNode } from 'react';
import { Link } from 'react-router';
import { EqIcon } from './EqIcon';
import styles from './EqListItem.module.css';

/**
 * A link row of `EqList`: `meta` above the text clamped to two lines, `detail` below it. `status`
 * sits at the end of `meta` on mobile and before the chevron on desktop.
 */
export function EqListItem({
  to,
  state,
  meta,
  children,
  detail,
  status,
}: {
  to: string;
  state?: object;
  meta: ReactNode;
  children: ReactNode;
  detail?: ReactNode;
  status?: ReactNode;
}) {
  return (
    <li>
      <Link to={to} state={state} className={styles.item}>
        <span className={styles.content}>
          <span className={styles.meta}>{meta}</span>
          <span className={styles.text}>{children}</span>
          {detail !== undefined && <span className={styles.detail}>{detail}</span>}
        </span>
        {status !== undefined && <span className={styles.status}>{status}</span>}
        <span className={styles.chevron}>
          <EqIcon name="chevronRight" size="lg" />
        </span>
      </Link>
    </li>
  );
}
