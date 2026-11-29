import { EqIcon } from './EqIcon';
import styles from './EqOption.module.css';

export function EqOption({ number, correct, children }: { number: number; correct: boolean; children: string }) {
  return (
    <li className={[styles.option, correct && styles.correct].filter(Boolean).join(' ')}>
      <span className={styles.number}>{number}</span>
      <span className={styles.body}>
        {children}
        {correct && (
          <span className={styles.tag}>
            <EqIcon name="check" size="xs" bold />
            Správná odpověď
          </span>
        )}
      </span>
    </li>
  );
}
