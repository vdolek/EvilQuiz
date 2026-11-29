import type { ReactNode } from 'react';
import styles from './EqFilterLayout.module.css';

/**
 * A filtered list: the filters beside the results on desktop. On mobile the `toolbar` takes their
 * place and the filters show only while `filtersOpen`.
 */
export function EqFilterLayout({
  search,
  toolbar,
  filters,
  filtersId,
  filtersOpen,
  summary,
  hint,
  children,
  more,
}: {
  search: ReactNode;
  toolbar: ReactNode;
  filters: ReactNode;
  filtersId: string;
  filtersOpen: boolean;
  summary: string;
  hint: string;
  children: ReactNode;
  more: ReactNode;
}) {
  return (
    <div className={styles.layout}>
      <div className={styles.search}>{search}</div>
      <div className={styles.toolbar}>{toolbar}</div>
      <section
        id={filtersId}
        aria-label="Filtry"
        className={[styles.filters, filtersOpen && styles.open].filter(Boolean).join(' ')}
      >
        {filters}
      </section>
      <div className={styles.summary}>
        <span role="status" className={styles.count}>
          {summary}
        </span>
        <span className={styles.hint}>{hint}</span>
      </div>
      <div className={styles.results}>{children}</div>
      <div className={styles.more}>{more}</div>
    </div>
  );
}
