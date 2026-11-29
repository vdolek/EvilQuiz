import { Link } from 'react-router';
import { EqDateTime } from './EqDateTime';
import { EqStatus } from './EqStatus';
import styles from './EqHistoryRow.module.css';

/** One answer of `EqHistoryDay`; on mobile the whole row links to the question. */
export function EqHistoryRow({
  at,
  to,
  question,
  category,
  answer,
  right,
  mode,
}: {
  at: number;
  to: string;
  question: string;
  category: string;
  answer: string;
  right: boolean;
  mode: string;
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
      </td>
      <td className={styles.result}>
        <EqStatus result={right ? 'right' : 'wrong'} />
      </td>
      <td className={styles.mode}>
        <span className={styles.mobile}>{'\u00a0· '}</span>
        {mode}
      </td>
    </tr>
  );
}
