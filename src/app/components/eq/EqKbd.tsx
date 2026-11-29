import styles from './EqKbd.module.css';

/** A keyboard key; `onAccent` sits inside a primary button. */
export function EqKbd({ children, onAccent = false }: { children: string; onAccent?: boolean }) {
  return <kbd className={[styles.key, onAccent && styles.onAccent].filter(Boolean).join(' ')}>{children}</kbd>;
}
