import styles from './EqDateTime.module.css';

const dateFormat = new Intl.DateTimeFormat('cs', { day: 'numeric', month: 'numeric', year: 'numeric' });
const timeFormat = new Intl.DateTimeFormat('cs', { hour: 'numeric', minute: '2-digit' });

/** A moment in Czech, `29. 11. 2026, 16:04`; `timeOnMobile` leaves out the date on mobile. */
export function EqDateTime({ at, timeOnMobile = false }: { at: number; timeOnMobile?: boolean }) {
  return (
    <time dateTime={new Date(at).toISOString()}>
      <span className={timeOnMobile ? styles.desktop : undefined}>{dateFormat.format(at)}, </span>
      {timeFormat.format(at)}
    </time>
  );
}
