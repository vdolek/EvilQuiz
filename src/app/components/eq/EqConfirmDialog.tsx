import { useEffect, useId, useRef, type ReactNode } from 'react';
import { EqButton } from './EqButton';
import { EqIcon } from './EqIcon';
import styles from './EqConfirmDialog.module.css';

/**
 * A native modal dialog that asks to confirm a destructive step while `open`: `confirm` labels the
 * button that calls `onConfirm`; Escape and Zrušit call `onClose`.
 */
export function EqConfirmDialog({
  title,
  open,
  confirm,
  onConfirm,
  onClose,
  children,
}: {
  title: string;
  open: boolean;
  confirm: string;
  onConfirm: () => void;
  onClose: () => void;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = ref.current;
    if (open && dialog?.open === false) {
      dialog.showModal();
    } else if (!open && dialog?.open === true) {
      dialog.close();
    }
  }, [open]);

  return (
    <dialog ref={ref} className={styles.dialog} aria-labelledby={titleId} onClose={onClose}>
      <span className={styles.icon}>
        <EqIcon name="trash" size="xl" />
      </span>
      <h2 id={titleId} className={styles.title}>
        {title}
      </h2>
      <p className={styles.text}>{children}</p>
      <div className={styles.actions}>
        <EqButton variant="secondary" size="tall" onClick={onClose}>
          Zrušit
        </EqButton>
        <EqButton variant="danger" size="tall" onClick={onConfirm}>
          {confirm}
        </EqButton>
      </div>
    </dialog>
  );
}
