import type { ReactNode } from 'react';
import styles from './EqSessionBar.module.css';

/** The desktop head of a running session: `title` over `detail`, `end` on the right. */
export function EqSessionBar({ title, detail, end }: { title: string; detail: string; end?: ReactNode }) {
  return (
    <div className={styles.bar}>
      <div className={styles.titles}>
        <span className={styles.title}>{title}</span>
        <span className={styles.detail}>{detail}</span>
      </div>
      {end !== undefined && <div className={styles.end}>{end}</div>}
    </div>
  );
}
