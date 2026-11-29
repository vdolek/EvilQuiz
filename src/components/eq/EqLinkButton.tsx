import type { ComponentProps } from 'react';
import { Link } from 'react-router';
import type { EqButtonVariant } from './EqButton';
import styles from './EqButton.module.css';

export function EqLinkButton({
  variant = 'primary',
  ...props
}: { variant?: EqButtonVariant } & Omit<ComponentProps<typeof Link>, 'className'>) {
  return <Link className={`${styles.button ?? ''} ${styles[variant] ?? ''}`} {...props} />;
}
