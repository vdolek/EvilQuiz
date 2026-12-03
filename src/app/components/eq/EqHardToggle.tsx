import { EqIcon } from './EqIcon';
import { EqKbd } from './EqKbd';
import { EqVisible } from './EqVisible';
import styles from './EqHardToggle.module.css';

/**
 * Marks a question as hard and removes the mark. `inline` sits at the end of a chip row, short on
 * mobile, with its `shortcut` on desktop; `block` fills a card; `icon` is a bare icon in a list row.
 */
export function EqHardToggle({
  hard,
  onToggle,
  variant,
  shortcut,
}: {
  hard: boolean;
  onToggle: (hard: boolean) => void;
  variant: 'inline' | 'block' | 'icon';
  shortcut?: string;
}) {
  const toggle = () => {
    onToggle(!hard);
  };
  if (variant === 'icon') {
    return (
      <button type="button" className={styles.icon} aria-pressed={hard} aria-label="Těžká otázka" onClick={toggle}>
        <EqIcon name="flame" size="lg" filled={hard} />
      </button>
    );
  }
  const label = hard ? (
    <>
      Těžká
      <EqIcon name="check" size="sm" bold />
    </>
  ) : (
    'Označit jako těžkou'
  );
  return (
    <button type="button" className={[styles.button, styles[variant]].join(' ')} aria-pressed={hard} onClick={toggle}>
      <EqIcon name="flame" size={variant === 'block' ? 'md' : 'sm'} filled={hard} />
      {variant === 'block' ? (
        label
      ) : (
        <>
          <EqVisible on="desktop">{label}</EqVisible>
          <EqVisible on="mobile">Těžká</EqVisible>
          {shortcut !== undefined && (
            <EqVisible on="desktop">
              <EqKbd small>{shortcut}</EqKbd>
            </EqVisible>
          )}
        </>
      )}
    </button>
  );
}
