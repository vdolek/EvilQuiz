import { EqIcon } from './EqIcon';
import styles from './EqChoice.module.css';

/**
 * An option of a question under its key `number`. With `onSelect` it is a button, `selected` when
 * chosen. With `result` it shows the revealed answer in the same box, a check or a cross in place
 * of the number; `chosen` marks the user's own.
 */
export function EqChoice({
  number,
  children,
  onSelect,
  selected = false,
  result,
  chosen = false,
}: {
  number: number;
  children: string;
  onSelect?: (() => void) | undefined;
  selected?: boolean;
  result?: 'right' | 'wrong' | 'other' | undefined;
  chosen?: boolean;
}) {
  if (onSelect !== undefined) {
    return (
      <li>
        <button
          type="button"
          className={[styles.choice, selected && styles.selected].filter(Boolean).join(' ')}
          aria-pressed={selected}
          onClick={onSelect}
        >
          <span className={styles.number}>{number}</span>
          {children}
        </button>
      </li>
    );
  }

  const label = chosen ? 'Tvoje odpověď' : result === 'right' ? 'Správná odpověď' : undefined;
  return (
    <li className={[styles.revealed, result !== undefined && styles[result]].filter(Boolean).join(' ')}>
      <span className={styles.number}>
        {result === 'right' || result === 'wrong' ? (
          <EqIcon name={result === 'right' ? 'check' : 'close'} size="sm" bold />
        ) : (
          number
        )}
      </span>
      {children}
      {label !== undefined && <span className={styles.label}>{label}</span>}
    </li>
  );
}
