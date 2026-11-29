import styles from './EqTile.module.css';

/** A checkbox or radio as a tile: `detail` below the label, `count` at the end. */
export function EqTile({
  type,
  name,
  label,
  detail,
  count,
  checked,
  onChange,
}: {
  type: 'checkbox' | 'radio';
  name?: string;
  label: string;
  detail?: string;
  count?: number;
  checked: boolean;
  onChange: (checked: boolean) => void;
}) {
  return (
    <label className={[styles.tile, detail !== undefined && styles.described].filter(Boolean).join(' ')}>
      <input
        type={type}
        name={name}
        className={styles.input}
        checked={checked}
        onChange={(event) => {
          onChange(event.target.checked);
        }}
      />
      {detail === undefined ? (
        label
      ) : (
        <span>
          <span className={styles.label}>{label}</span>
          <span className={styles.detail}>{detail}</span>
        </span>
      )}
      {count !== undefined && <span className={styles.count}>{count}</span>}
    </label>
  );
}
