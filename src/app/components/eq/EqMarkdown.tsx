import Markdown from 'react-markdown';
import styles from './EqMarkdown.module.css';

/** Renders Markdown without raw HTML, in the surrounding font size. */
export function EqMarkdown({ children }: { children: string }) {
  return (
    <div className={styles.markdown}>
      <Markdown skipHtml>{children}</Markdown>
    </div>
  );
}
