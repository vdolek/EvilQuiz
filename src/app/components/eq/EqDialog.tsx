import { useEffect, useRef, type ReactNode } from 'react';
import { EqIcon } from './EqIcon';
import styles from './EqDialog.module.css';

/** A native modal dialog shown while `open`; Escape and the close button call `onClose`. */
export function EqDialog({
  title,
  open,
  onClose,
  children,
}: {
  title: string;
  open: boolean;
  onClose: () => void;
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
    <dialog ref={ref} className={styles.dialog} aria-label={title} onClose={onClose}>
      <div className={styles.header}>
        <h2 className={styles.title}>{title}</h2>
        <button type="button" className={styles.close} aria-label="Zavřít" onClick={onClose}>
          <EqIcon name="close" size="lg" />
        </button>
      </div>
      {children}
    </dialog>
  );
}
