import { EqIcon } from './EqIcon';
import styles from './EqScore.module.css';

/** The running score with its check mark; `sm` takes the surrounding text style. */
export function EqScore({ children, size }: { children: string; size: 'sm' | 'md' }) {
  return (
    <span className={[styles.score, styles[size]].join(' ')}>
      <EqIcon name="check" size={size === 'sm' ? 'xs' : 'md'} bold />
      {children}
    </span>
  );
}
