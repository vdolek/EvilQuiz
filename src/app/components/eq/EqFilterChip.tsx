import { EqIcon } from './EqIcon';
import styles from './EqFilterChip.module.css';

export function EqFilterChip({ label, onRemove }: { label: string; onRemove: () => void }) {
  return (
    <button type="button" className={styles.chip} aria-label={`Odebrat filtr ${label}`} onClick={onRemove}>
      {label}
      <EqIcon name="close" size="md" />
    </button>
  );
}
