import { EqIcon } from './EqIcon';
import styles from './EqTimerPill.module.css';

/** The countdown of the mobile header. */
export function EqTimerPill({ children }: { children: string }) {
  return (
    <span className={styles.pill}>
      <EqIcon name="clock" size="sm" />
      <span role="timer">{children}</span>
    </span>
  );
}
