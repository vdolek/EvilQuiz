import styles from './EqQuestionText.module.css';

/** The question as the page heading, sized for the question `detail`, the practice `test` or the `quiz`. */
export function EqQuestionText({ children, size = 'detail' }: { children: string; size?: 'detail' | 'test' | 'quiz' }) {
  return <h1 className={[styles.text, styles[size]].join(' ')}>{children}</h1>;
}
