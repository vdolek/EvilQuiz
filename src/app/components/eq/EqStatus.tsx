import { EqIcon } from './EqIcon';
import styles from './EqStatus.module.css';

const labels = { right: 'Správně', wrong: 'Špatně', none: 'Nezodpovězeno' };

/** Whether an answer was right, or that there is none yet. */
export function EqStatus({ result }: { result: 'right' | 'wrong' | 'none' }) {
  return (
    <span className={[styles.status, styles[result]].join(' ')}>
      {result !== 'none' && <EqIcon name={result === 'right' ? 'check' : 'close'} size="xs" bold />}
      {labels[result]}
    </span>
  );
}
