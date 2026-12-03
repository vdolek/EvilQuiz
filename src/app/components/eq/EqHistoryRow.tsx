import type { ReactNode } from 'react';
import { Link } from 'react-router';
import { EqDateTime } from './EqDateTime';
import { EqStatus } from './EqStatus';
import styles from './EqHistoryRow.module.css';

/**
 * One answer of `EqHistoryDay`, with `correctAnswer` under a wrong one; the whole row links to the
 * question except `mark`, the hard mark toggle.
 */
export function EqHistoryRow({
  at,
  to,
  question,
  category,
  answer,
  correctAnswer,
  right,
  mode,
  mark,
}: {
  at: number;
  to: string;
  question: string;
  category: string;
  answer: string;
  correctAnswer?: string | undefined;
  right: boolean;
  mode: string;
  mark: ReactNode;
}) {
  return (
    <tr className={styles.row}>
      <td className={styles.when}>
        <EqDateTime at={at} timeOnMobile />
      </td>
      <td className={styles.question}>
        <Link to={to} className={styles.link}>
          {question}
        </Link>
      </td>
      <td className={styles.category}>{category}</td>
      <td className={styles.answer}>
        <span className={styles.clamp}>
          <span className={styles.mobile}>Odpověď: </span>
          {answer}
        </span>
        {correctAnswer !== undefined && (
          <span className={[styles.clamp, styles.correct].join(' ')}>Správně: {correctAnswer}</span>
        )}
      </td>
      <td className={styles.result}>
        <EqStatus result={right ? 'right' : 'wrong'} />
      </td>
      <td className={styles.mode}>
        <span className={styles.mobile}>{'\u00a0· '}</span>
        {mode}
      </td>
      <td className={styles.mark}>{mark}</td>
    </tr>
  );
}
