import type { ReactNode } from 'react';
import styles from './EqCard.module.css';

/** `question` and `comment` are the roomier cards of the question detail. */
export function EqCard({
  variant = 'default',
  children,
}: {
  variant?: 'default' | 'question' | 'comment';
  children: ReactNode;
}) {
  return <section className={[styles.card, styles[variant]].join(' ')}>{children}</section>;
}
