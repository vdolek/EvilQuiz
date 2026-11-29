import styles from './EqSelect.module.css';

/** `filter` hides the label, which the first option then names, and sizes the select to a filter row. */
export function EqSelect({
  label,
  value,
  options,
  onChange,
  variant = 'field',
}: {
  label: string;
  value: string;
  options: { value: string; label: string }[];
  onChange: (value: string) => void;
  variant?: 'field' | 'filter';
}) {
  return (
    <label className={[styles.field, variant === 'filter' && styles.filter].filter(Boolean).join(' ')}>
      <span className={styles.label}>{label}</span>
      <select
        className={styles.select}
        value={value}
        onChange={(event) => {
          onChange(event.target.value);
        }}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </label>
  );
}
