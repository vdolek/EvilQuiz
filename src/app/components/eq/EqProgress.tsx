import styles from './EqProgress.module.css';

/** A labelled progress bar with a muted `detail` beside the label. */
export function EqProgress({
  label,
  detail,
  value,
  max,
}: {
  label: string;
  detail: string;
  value: number;
  max: number;
}) {
  return (
    <div className={styles.progress}>
      <div className={styles.labels}>
        <span className={styles.label}>{label}</span>
        <span className={styles.detail}>{detail}</span>
      </div>
      <progress className={styles.bar} value={value} max={max} aria-label={detail} />
    </div>
  );
}
