import { useId } from 'react';
import styles from './EqCategoryTable.module.css';

/** The categories with the share of their questions seen and the success `rate`; `note` shows on desktop only. */
export function EqCategoryTable({
  title,
  note,
  rows,
}: {
  title: string;
  note?: string | undefined;
  rows: { label: string; seen: number; total: number; rate: string }[];
}) {
  const titleId = useId();
  return (
    <section aria-labelledby={titleId} className={styles.card}>
      <div className={styles.head}>
        <h2 id={titleId} className={styles.title}>
          {title}
        </h2>
        {note !== undefined && <span className={styles.note}>{note}</span>}
      </div>
      <table className={styles.table} aria-labelledby={titleId}>
        <thead className={styles.thead}>
          <tr className={styles.headRow}>
            <th scope="col">Kategorie</th>
            <th scope="col">Viděno</th>
            <th scope="col" className={styles.number}>
              Otázek
            </th>
            <th scope="col" className={styles.number}>
              Úspěšnost
            </th>
          </tr>
        </thead>
        <tbody className={styles.body}>
          {rows.map((row) => (
            <tr key={row.label} className={styles.row}>
              <th scope="row" className={styles.label}>
                {row.label}
              </th>
              <td className={styles.barCell}>
                <progress className={styles.bar} value={row.seen} max={row.total} aria-label={`${row.label}, viděno`} />
              </td>
              <td className={styles.count}>
                <span className={styles.desktop}>
                  {row.seen} / {row.total}
                </span>
                <span className={styles.mobile}>
                  viděno {row.seen} z {row.total}
                </span>
              </td>
              <td className={styles.rate}>{row.rate}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
