import type { ReactNode } from 'react';
import styles from './EqHistoryDay.module.css';

/** The `EqHistoryRow`s of one day under its `label`, which shows on mobile only. */
export function EqHistoryDay({ label, children }: { label: string; children: ReactNode }) {
  return (
    <tbody className={styles.day}>
      <tr className={styles.dayRow}>
        <th colSpan={6} scope="rowgroup" className={styles.dayLabel}>
          {label}
        </th>
      </tr>
      {children}
    </tbody>
  );
}
