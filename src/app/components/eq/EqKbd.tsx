import styles from './EqKbd.module.css';

/** A keyboard key; `onAccent` sits inside a primary button, `small` inside a small one. */
export function EqKbd({
  children,
  onAccent = false,
  small = false,
}: {
  children: string;
  onAccent?: boolean;
  small?: boolean;
}) {
  return (
    <kbd className={[styles.key, onAccent && styles.onAccent, small && styles.small].filter(Boolean).join(' ')}>
      {children}
    </kbd>
  );
}
