import styles from './EqQuestionGrid.module.css';

/** Buttons to every question of a test by number, with the legend of their states. */
export function EqQuestionGrid({
  label,
  answered,
  current,
  onSelect,
}: {
  label: string;
  answered: boolean[];
  current: number;
  onSelect: (index: number) => void;
}) {
  return (
    <div className={styles.wrapper}>
      <div role="group" aria-label={label} className={styles.grid}>
        {answered.map((done, index) => (
          <button
            key={index}
            type="button"
            className={[styles.cell, done && styles.answered, index === current && styles.current]
              .filter(Boolean)
              .join(' ')}
            aria-current={index === current || undefined}
            aria-label={`Otázka ${String(index + 1)}, ${done ? 'zodpovězeno' : 'bez odpovědi'}`}
            onClick={() => {
              onSelect(index);
            }}
          >
            {index + 1}
          </button>
        ))}
      </div>
      <div className={styles.legend}>
        <span className={styles.key}>
          <span className={[styles.swatch, styles.answered].join(' ')} />
          Zodpovězeno
        </span>
        <span className={styles.key}>
          <span className={styles.swatch} />
          Bez odpovědi
        </span>
        <span className={styles.key}>
          <span className={[styles.swatch, styles.current].join(' ')} />
          Aktuální
        </span>
      </div>
    </div>
  );
}
