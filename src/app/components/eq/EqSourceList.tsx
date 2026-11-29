import { EqIcon } from './EqIcon';
import styles from './EqSourceList.module.css';

/** External links, each opening in a new tab; without `title` they follow the text above undivided. */
export function EqSourceList({ title, sources }: { title?: string; sources: { label: string; url: string }[] }) {
  return (
    <section className={title === undefined ? styles.bare : styles.sources}>
      {title !== undefined && <h3 className={styles.title}>{title}</h3>}
      <ul className={styles.list}>
        {sources.map((source) => (
          <li key={source.url}>
            <a href={source.url} target="_blank" rel="noreferrer" className={styles.link}>
              {source.label}
              <EqIcon name="external" size="xs" />
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
