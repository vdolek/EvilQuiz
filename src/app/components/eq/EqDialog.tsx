import { useEffect, useRef, type ReactNode } from 'react';
import { EqIcon } from './EqIcon';
import styles from './EqDialog.module.css';

const icons = { warning: 'alert', danger: 'trash', exclude: 'ban', settings: 'sliders', info: 'info' } as const;

/**
 * A native modal dialog shown while `open`; Escape calls `onClose`. With `actions` it is a
 * confirmation under the icon of its `tone`, its `children` the text and `control` the content below it;
 * otherwise a sheet with a close button.
 */
export function EqDialog({
  title,
  open,
  onClose,
  actions,
  tone = 'warning',
  control,
  children,
}: {
  title: string;
  open: boolean;
  onClose: () => void;
  actions?: ReactNode;
  tone?: 'warning' | 'danger' | 'exclude' | 'settings' | 'info';
  control?: ReactNode;
  children?: ReactNode;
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
          <span className={[styles.icon, styles[tone]].filter(Boolean).join(' ')}>
            <EqIcon name={icons[tone]} size="xl" />
          </span>
          <h2 className={styles.confirmTitle}>{title}</h2>
          {children !== undefined && <p className={styles.text}>{children}</p>}
          {control}
          <div className={styles.actions}>{actions}</div>
        </>
      )}
    </dialog>
  );
}
