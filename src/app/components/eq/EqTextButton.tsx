import type { ComponentProps } from 'react';
import styles from './EqTextButton.module.css';

/** A button that looks like the text around it. */
export function EqTextButton(props: Omit<ComponentProps<'button'>, 'className'>) {
  return <button type="button" className={styles.button} {...props} />;
}
