import styles from './EqStat.module.css';

/** A labelled figure; `timer` is the large countdown, otherwise it is a smaller figure at the end. */
export function EqStat({ label, children, timer = false }: { label: string; children: string; timer?: boolean }) {
  return (
    <div className={[styles.stat, timer ? styles.timer : styles.end].join(' ')}>
      <span className={styles.label}>{label}</span>
      <span className={styles.value} role={timer ? 'timer' : undefined}>
        {children}
      </span>
    </div>
  );
}
