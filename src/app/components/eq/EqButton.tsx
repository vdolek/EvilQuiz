import type { ComponentProps } from 'react';
import styles from './EqButton.module.css';

export type EqButtonVariant = 'primary' | 'secondary';

export function EqButton({
  variant = 'primary',
  ...props
}: { variant?: EqButtonVariant } & Omit<ComponentProps<'button'>, 'className'>) {
  return <button type="button" className={`${styles.button ?? ''} ${styles[variant] ?? ''}`} {...props} />;
}
