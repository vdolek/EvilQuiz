import styles from './EqFacts.module.css';

/** A row of key figures, each a `value` above its `label`. */
export function EqFacts({ facts }: { facts: { value: string; label: string }[] }) {
  return (
    <ul className={styles.facts}>
      {facts.map((fact) => (
        <li key={fact.label} className={styles.fact}>
          <strong className={styles.value}>{fact.value}</strong>
          <span className={styles.label}>{fact.label}</span>
        </li>
      ))}
    </ul>
  );
}
