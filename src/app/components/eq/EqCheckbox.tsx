import styles from './EqCheckbox.module.css';

/** `count` is shown at the end of the row; `separated` draws a divider above it. */
export function EqCheckbox({
  label,
  count,
  checked,
  onChange,
  separated = false,
}: {
  label: string;
  count?: number;
  checked: boolean;
  onChange: (checked: boolean) => void;
  separated?: boolean;
}) {
  return (
    <label className={[styles.row, separated && styles.separated].filter(Boolean).join(' ')}>
      <input
        type="checkbox"
        className={styles.input}
        checked={checked}
        onChange={(event) => {
          onChange(event.target.checked);
        }}
      />
      {label}
      {count !== undefined && <span className={styles.count}>{count}</span>}
    </label>
  );
}
