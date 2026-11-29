import type { ReactNode } from 'react';
import { EqIcon } from './EqIcon';
import styles from './EqNote.module.css';

/** The warning note: an outdated or disputable official answer. */
export function EqNote({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section role="note" aria-label={title} className={styles.note}>
      <EqIcon name="warning" size="xl" />
      <div className={styles.body}>
        <strong className={styles.title}>{title}</strong>
        {children}
      </div>
    </section>
  );
}
