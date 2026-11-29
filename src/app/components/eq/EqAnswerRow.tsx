import { EqDateTime } from './EqDateTime';
import { EqStatus } from './EqStatus';
import styles from './EqAnswerRow.module.css';

/** An own answer in `EqRowsCard`: when and whether right, `children` below. */
export function EqAnswerRow({ at, right, children }: { at: number; right: boolean; children: string }) {
  return (
    <li className={styles.row}>
      <span className={styles.head}>
        <span className={styles.when}>
          <EqDateTime at={at} />
        </span>
        <EqStatus result={right ? 'right' : 'wrong'} />
      </span>
      <span className={styles.detail}>{children}</span>
    </li>
  );
}
