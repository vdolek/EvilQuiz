import { useId } from 'react';
import { EqIcon } from './EqIcon';
import styles from './EqCheckList.module.css';

/** Labelled statements, each behind a check mark. */
export function EqCheckList({ title, items }: { title: string; items: string[] }) {
  const titleId = useId();
  return (
    <section aria-labelledby={titleId} className={styles.section}>
      <h2 id={titleId} className={styles.title}>
        {title}
      </h2>
      <ul className={styles.items}>
        {items.map((item) => (
          <li key={item} className={styles.item}>
            <EqIcon name="check" size="md" />
            {item}
          </li>
        ))}
      </ul>
    </section>
  );
}
