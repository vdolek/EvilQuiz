import type { ComponentProps } from 'react';
import styles from './EqButton.module.css';

export type EqButtonVariant = 'primary' | 'secondary' | 'ghost';

export function EqButton({
  variant = 'primary',
  size = 'md',
  ...props
}: { variant?: EqButtonVariant; size?: 'md' | 'sm' | 'lg' } & Omit<ComponentProps<'button'>, 'className'>) {
  return <button type="button" className={[styles.button, styles[variant], styles[size]].join(' ')} {...props} />;
}
