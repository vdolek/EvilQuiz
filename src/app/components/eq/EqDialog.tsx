import { useEffect, useRef, type ReactNode } from 'react';
import { EqIcon } from './EqIcon';
import styles from './EqDialog.module.css';

/**
 * A native modal dialog shown while `open`; Escape calls `onClose`. With `actions` it is a
 * confirmation under a warning icon, its `children` the text; otherwise a sheet with a close button.
 */
export function EqDialog({
  title,
  open,
  onClose,
  actions,
  children,
}: {
  title: string;
  open: boolean;
  onClose: () => void;
  actions?: ReactNode;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (open && dialog?.open === false) {
      dialog.showModal();
    } else if (!open && dialog?.open === true) {
      dialog.close();
    }
  }, [open]);

  return (
    <dialog
      ref={ref}
      className={[styles.dialog, actions !== undefined && styles.confirm].filter(Boolean).join(' ')}
      aria-label={title}
      onClose={onClose}
    >
      {actions === undefined ? (
        <>
          <div className={styles.header}>
            <h2 className={styles.title}>{title}</h2>
            <button type="button" className={styles.close} aria-label="Zavřít" onClick={onClose}>
              <EqIcon name="close" size="lg" />
            </button>
          </div>
          {children}
        </>
      ) : (
        <>
          <span className={styles.icon}>
            <EqIcon name="alert" size="xl" />
          </span>
          <h2 className={styles.confirmTitle}>{title}</h2>
          <p className={styles.text}>{children}</p>
          <div className={styles.actions}>{actions}</div>
        </>
      )}
    </dialog>
  );
}
