import type { ReactNode } from 'react';
import styles from './EqHistoryTable.module.css';

/**
 * The answer history: a table on desktop, a card per day on mobile, the last column the hard mark. `children` are `EqHistoryDay`s;
 * `more` sits below them.
 */
export function EqHistoryTable({ label, children, more }: { label: string; children: ReactNode; more: ReactNode }) {
  return (
    <>
      <div className={styles.card}>
        <table className={styles.table} aria-label={label}>
          <thead className={styles.head}>
            <tr>
              <th scope="col">Datum a čas</th>
              <th scope="col">Otázka</th>
              <th scope="col">Kategorie</th>
              <th scope="col">Moje odpověď</th>
              <th scope="col">Výsledek</th>
              <th scope="col">Režim</th>
              <th scope="col" aria-label="Těžká" />
            </tr>
          </thead>
          {children}
        </table>
      </div>
      <div className={styles.more}>{more}</div>
    </>
  );
}
