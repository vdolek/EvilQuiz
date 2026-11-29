import styles from './EqQuestionText.module.css';

export function EqQuestionText({ children }: { children: string }) {
  return <h1 className={styles.text}>{children}</h1>;
}
