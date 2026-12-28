import { useEffect, useRef, type ReactNode } from 'react';
import { EqIcon } from './EqIcon';
import styles from './EqDialog.module.css';

const icons = { warning: 'alert', danger: 'trash', exclude: 'ban', settings: 'sliders', error: 'alert' } as const;

/**
 * A native modal dialog shown while `open`; Escape calls `onClose`. With `actions` it is a
 * confirmation under the icon of its `tone`, its `children` the text and `control` the content below it;
 * otherwise a sheet with a close button. With `footer` the sheet has the icon of its `tone` beside the
 * title and the `footer` buttons below its content.
 */
export function EqDialog({
  title,
  open,
  onClose,
  actions,
  tone = 'warning',
  control,
  footer,
  children,
}: {
  title: string;
  open: boolean;
  onClose: () => void;
  actions?: ReactNode;
  tone?: 'warning' | 'danger' | 'exclude' | 'settings' | 'error';
  control?: ReactNode;
  footer?: ReactNode;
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
            {footer !== undefined && (
              <span className={[styles.headerIcon, styles[tone]].filter(Boolean).join(' ')}>
                <EqIcon name={icons[tone]} size="lg" />
              </span>
            )}
            <h2 className={styles.title}>{title}</h2>
            <button type="button" className={styles.close} aria-label="Zavřít" onClick={onClose}>
              <EqIcon name="close" size="lg" />
            </button>
          </div>
          {children}
          {footer !== undefined && <div className={styles.footer}>{footer}</div>}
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
