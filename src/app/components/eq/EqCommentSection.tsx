import type { ReactNode } from 'react';
import { EqIcon } from './EqIcon';
import styles from './EqCommentSection.module.css';

/** The comment after an answer: its own card on mobile, the end of the question card on desktop. */
export function EqCommentSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className={styles.section}>
      <h2 className={styles.title}>
        <EqIcon name="book" size="md" />
        {title}
      </h2>
      {children}
    </section>
  );
}
