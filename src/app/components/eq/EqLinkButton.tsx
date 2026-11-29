import type { ComponentProps } from 'react';
import { Link } from 'react-router';
import type { EqButtonSize, EqButtonVariant } from './EqButton';
import styles from './EqButton.module.css';

export function EqLinkButton({
  variant = 'primary',
  size = 'md',
  ...props
}: { variant?: EqButtonVariant; size?: EqButtonSize } & Omit<ComponentProps<typeof Link>, 'className'>) {
  return <Link className={[styles.button, styles[variant], styles[size]].join(' ')} {...props} />;
}
