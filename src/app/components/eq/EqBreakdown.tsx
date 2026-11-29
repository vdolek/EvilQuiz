import styles from './EqBreakdown.module.css';

/** A card of labelled bars, each with its `value` of `max`. */
export function EqBreakdown({ title, rows }: { title: string; rows: { label: string; value: number; max: number }[] }) {
  return (
    <section className={styles.card} aria-label={title}>
      <h2 className={styles.title}>{title}</h2>
      <ul className={styles.rows}>
        {rows.map((row) => (
          <li key={row.label} className={styles.row}>
            <span className={styles.label}>{row.label}</span>
            <progress className={styles.bar} value={row.value} max={row.max} aria-label={row.label} />
            <span className={styles.value}>
              {row.value} / {row.max}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
