import { EqIcon } from './EqIcon';
import styles from './EqSearchField.module.css';

export function EqSearchField({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <label className={styles.field}>
      <EqIcon name="search" size="lg" />
      <input
        type="search"
        className={styles.input}
        aria-label={label}
        value={value}
        onChange={(event) => {
          onChange(event.target.value);
        }}
      />
    </label>
  );
}
