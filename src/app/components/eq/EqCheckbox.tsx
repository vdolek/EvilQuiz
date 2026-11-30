import styles from './EqCheckbox.module.css';

/** `count` is shown at the end of the row; `separated` draws a divider above it. `radio` joins the group `name`. */
export function EqCheckbox({
  type = 'checkbox',
  name,
  label,
  count,
  checked,
  onChange,
  separated = false,
}: {
  type?: 'checkbox' | 'radio';
  name?: string;
  label: string;
  count?: number | undefined;
  checked: boolean;
  onChange: (checked: boolean) => void;
  separated?: boolean;
}) {
  return (
    <label className={[styles.row, separated && styles.separated].filter(Boolean).join(' ')}>
      <input
        type={type}
        name={name}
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
