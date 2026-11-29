import styles from './EqQuestionText.module.css';

/** The question as the page heading; `quiz` is its size while answering, `answered` after. */
export function EqQuestionText({
  children,
  size = 'detail',
}: {
  children: string;
  size?: 'detail' | 'quiz' | 'answered';
}) {
  return <h1 className={[styles.text, styles[size]].join(' ')}>{children}</h1>;
}
