import { useEffect, useRef } from 'react';
import styles from './EqQuestionText.module.css';

/**
 * The question as the page heading, sized for the question `detail`, the practice `test` or the `quiz`.
 * `focused` scrolls the page to the top and focuses the heading whenever the question changes.
 */
export function EqQuestionText({
  children,
  size = 'detail',
  focused = false,
}: {
  children: string;
  size?: 'detail' | 'test' | 'quiz';
  focused?: boolean;
}) {
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    if (focused) {
      window.scrollTo(0, 0);
      heading.current?.focus({ preventScroll: true });
    }
  }, [focused, children]);

  return (
    <h1 ref={heading} tabIndex={focused ? -1 : undefined} className={[styles.text, styles[size]].join(' ')}>
      {children}
    </h1>
  );
}
