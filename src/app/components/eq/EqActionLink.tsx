import type { ReactNode } from 'react';
import { Link } from 'react-router';
import { EqIcon, type EqIconName } from './EqIcon';
import styles from './EqActionLink.module.css';

/** A link to a way of practising: its icon, `title` and a muted `detail`. */
export function EqActionLink({
  to,
  icon,
  title,
  detail,
}: {
  to: string;
  icon: EqIconName;
  title: string;
  detail: ReactNode;
}) {
  return (
    <Link to={to} className={styles.action}>
      <span className={styles.icon}>
        <EqIcon name={icon} size="lg" />
      </span>
      <span className={styles.text}>
        <span className={styles.title}>{title}</span>
        <span className={styles.detail}>{detail}</span>
      </span>
    </Link>
  );
}
