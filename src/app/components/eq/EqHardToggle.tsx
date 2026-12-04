import { EqIcon } from './EqIcon';
import { EqKbd } from './EqKbd';
import { EqVisible } from './EqVisible';
import styles from './EqHardToggle.module.css';

/**
 * Marks a question as hard and removes the mark, as high as a chip. It sits at the end of a chip row,
 * with its `shortcut` on desktop. A click inside a `<summary>` does not toggle its `<details>`.
 */
export function EqHardToggle({
  hard,
  onToggle,
  shortcut,
}: {
  hard: boolean;
  onToggle: (hard: boolean) => void;
  shortcut?: string;
}) {
  return (
    <button
      type="button"
      className={styles.button}
      aria-pressed={hard}
      onClick={(event) => {
        event.preventDefault();
        onToggle(!hard);
      }}
    >
      <EqIcon name="flame" size="xs" filled={hard} />
      Těžká
      {shortcut !== undefined && (
        <EqVisible on="desktop">
          <EqKbd small>{shortcut}</EqKbd>
        </EqVisible>
      )}
    </button>
  );
}
