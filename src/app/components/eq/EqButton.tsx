import type { ComponentProps } from 'react';
import styles from './EqButton.module.css';

export type EqButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger' | 'dangerSecondary';

/** `compact` and `tall` are smaller and taller on mobile, `md` on desktop. */
export type EqButtonSize = 'md' | 'sm' | 'lg' | 'compact' | 'tall';

export function EqButton({
  variant = 'primary',
  size = 'md',
  ...props
}: { variant?: EqButtonVariant; size?: EqButtonSize } & Omit<ComponentProps<'button'>, 'className'>) {
  return <button type="button" className={[styles.button, styles[variant], styles[size]].join(' ')} {...props} />;
}
