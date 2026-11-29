import { EqIcon } from './EqIcon';
import styles from './EqChoice.module.css';

/**
 * An option of a question under its key `number`. With `onSelect` it is a button, `selected` when
 * chosen. With `result` it shows the revealed answer: `chosen` marks the user's own.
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

  const tag = chosen ? 'Tvoje odpověď' : result === 'right' ? 'Správná odpověď' : undefined;
  return (
    <li className={[styles.revealed, result !== undefined && styles[result]].filter(Boolean).join(' ')}>
      <span className={styles.number}>{number}</span>
      <span className={styles.body}>
        <span className={styles.text}>{children}</span>
        {tag !== undefined && (
          <span className={styles.tag}>
            <EqIcon name={result === 'right' ? 'check' : 'close'} size="xs" bold />
            {tag}
          </span>
        )}
      </span>
    </li>
  );
}
