import type { ReactNode } from 'react';
import { EqIcon } from './EqIcon';
import styles from './EqReviewItem.module.css';

/**
 * A reviewed answer of `EqReviewList`: its `number`, `meta`, the question, the user's answer and the
 * correct one. It opens to show `children`.
 */
export function EqReviewItem({
  number,
  meta,
  question,
  yours,
  correct,
  children,
}: {
  number: number;
  meta: ReactNode;
  question: string;
  yours: string;
  correct: string;
  children: ReactNode;
}) {
  return (
    <li className={styles.item}>
      <details className={styles.details}>
        <summary className={styles.summary}>
          <span className={styles.number}>{number}.</span>
          <span className={styles.content}>
            <span className={styles.meta}>{meta}</span>
            <span className={styles.question}>{question}</span>
            <span className={[styles.answer, styles.wrong].join(' ')}>
              <EqIcon name="close" size="sm" bold />
              {yours}
            </span>
            <span className={[styles.answer, styles.right].join(' ')}>
              <EqIcon name="check" size="sm" bold />
              {correct}
            </span>
          </span>
          <span className={styles.chevron}>
            <EqIcon name="chevronRight" size="lg" />
          </span>
        </summary>
        <div className={styles.body}>{children}</div>
      </details>
    </li>
  );
}
