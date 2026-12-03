import { useId, type ReactNode } from 'react';
import styles from './EqTileGroup.module.css';

/** A labelled group of `EqTile`s, two columns on desktop or three when `triple`; `actions` sit beside the label. */
export function EqTileGroup({
  label,
  actions,
  triple = false,
  children,
}: {
  label: string;
  actions?: ReactNode;
  triple?: boolean;
  children: ReactNode;
}) {
  const labelId = useId();
  return (
    <div role="group" aria-labelledby={labelId} className={styles.group}>
      <div className={styles.header}>
        <span id={labelId} className={styles.label}>
          {label}
        </span>
        {actions !== undefined && <div className={styles.actions}>{actions}</div>}
      </div>
      <div className={[styles.tiles, triple && styles.triple].filter(Boolean).join(' ')}>{children}</div>
    </div>
  );
}
