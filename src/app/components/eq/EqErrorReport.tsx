import { useEffect, useState } from 'react';
import { EqIcon } from './EqIcon';
import styles from './EqErrorReport.module.css';

const copyStates = {
  idle: { icon: 'copy', label: 'Kopírovat' },
  copied: { icon: 'check', label: 'Zkopírováno' },
  failed: { icon: 'alert', label: 'Nepodařilo se zkopírovat' },
} as const;

/** The text of an error dialog with its collapsed details; `text` is what "Kopírovat" copies. */
export function EqErrorReport({
  message,
  rows,
  trace,
  text,
}: {
  message: string;
  rows: { label: string; value: string; code?: boolean }[];
  trace: string;
  text: string;
}) {
  const [expanded, setExpanded] = useState(false);
  const [copy, setCopy] = useState<keyof typeof copyStates>('idle');

  useEffect(() => {
    if (copy === 'idle') {
      return undefined;
    }
    const timer = window.setTimeout(() => {
      setCopy('idle');
    }, 2000);
    return () => {
      window.clearTimeout(timer);
    };
  }, [copy]);

  async function copyText() {
    try {
      // `navigator.clipboard` is missing outside a secure context, so the call itself throws there.
      await navigator.clipboard.writeText(text);
      setCopy('copied');
    } catch {
      setExpanded(true);
      setCopy('failed');
    }
  }

  return (
    <div className={styles.body}>
      <p className={styles.message}>{message}</p>
      <div className={styles.toolbar}>
        <button
          type="button"
          className={styles.action}
          aria-expanded={expanded}
          onClick={() => {
            setExpanded(!expanded);
          }}
        >
          <EqIcon name={expanded ? 'chevronDown' : 'chevronRight'} size="sm" />
          Podrobnosti
        </button>
        <button
          type="button"
          className={styles.action}
          onClick={() => {
            void copyText();
          }}
        >
          <EqIcon name={copyStates[copy].icon} size="sm" />
          {copyStates[copy].label}
        </button>
      </div>
      {expanded && (
        <div className={styles.details}>
          <dl className={styles.rows}>
            {rows.map((row) => (
              <div key={row.label} className={styles.row}>
                <dt className={styles.label}>{row.label}</dt>
                <dd className={row.code ? styles.code : styles.value}>{row.value}</dd>
              </div>
            ))}
          </dl>
          {trace !== '' && <pre className={styles.trace}>{trace}</pre>}
        </div>
      )}
    </div>
  );
}
