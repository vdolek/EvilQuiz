import { useRef, type MouseEvent, type PointerEvent } from 'react';
import { build } from '@/build';
import { EqIcon } from '@/components/eq/EqIcon';
import styles from './AppVersion.module.css';

const dateFormat = new Intl.DateTimeFormat('cs', { day: 'numeric', month: 'numeric', year: 'numeric' });
const timeFormat = new Intl.DateTimeFormat('cs', { hour: 'numeric', minute: '2-digit' });

/** A drag of the sheet this many pixels down closes it. */
const closeDistance = 48;

function moment(value: string | null) {
  if (value === null) {
    return '–';
  }
  const at = new Date(value);
  return `${dateFormat.format(at)} ${timeFormat.format(at)}`;
}

/** Whether the pointer is on the backdrop of the dialog. */
function isOutside(event: MouseEvent<HTMLDialogElement>) {
  const { left, right, top, bottom } = event.currentTarget.getBoundingClientRect();
  return event.clientX < left || event.clientX > right || event.clientY < top || event.clientY > bottom;
}

/** The version of the app as a small text; a click opens the details of its build. A phone shows it only `onOverview`. */
export function AppVersion({ onOverview }: { onOverview: boolean }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const grip = useRef<HTMLSpanElement>(null);
  const dragStart = useRef<number>(null);
  const pressedOutside = useRef(false);

  function startDrag(event: PointerEvent<HTMLElement>) {
    // Only the sheet of a phone shows the grip and drags.
    if (grip.current?.offsetParent && !(event.target as Element).closest('button')) {
      dragStart.current = event.clientY;
      event.currentTarget.setPointerCapture(event.pointerId);
    }
  }

  function drag(event: PointerEvent) {
    if (dragStart.current !== null) {
      const offset = Math.max(0, event.clientY - dragStart.current);
      dialog.current?.style.setProperty('translate', `0 ${String(offset)}px`);
    }
  }

  function endDrag(event: PointerEvent) {
    if (dragStart.current !== null) {
      const closes = event.type === 'pointerup' && event.clientY - dragStart.current > closeDistance;
      dragStart.current = null;
      dialog.current?.style.removeProperty('translate');
      if (closes) {
        dialog.current?.close();
      }
    }
  }

  return (
    <>
      <button
        type="button"
        className={[styles.version, onOverview && styles.onOverview].filter(Boolean).join(' ')}
        aria-haspopup="dialog"
        aria-label={`Verze ${build.version}`}
        onClick={() => {
          dialog.current?.showModal();
        }}
      >
        {build.version}
      </button>
      <dialog
        ref={dialog}
        className={styles.dialog}
        aria-label="EvilQuiz"
        onPointerDown={(event) => {
          pressedOutside.current = isOutside(event);
        }}
        onClick={(event) => {
          if (pressedOutside.current && isOutside(event)) {
            event.currentTarget.close();
          }
        }}
      >
        <div
          className={styles.header}
          onPointerDown={startDrag}
          onPointerMove={drag}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
        >
          <span ref={grip} className={styles.grip} />
          <img src="/favicon.svg" alt="" className={styles.logo} />
          <div>
            <h2 className={styles.name}>EvilQuiz</h2>
            <p className={styles.detail}>Verze {build.version}</p>
          </div>
          <button
            type="button"
            className={styles.close}
            aria-label="Zavřít"
            onClick={() => {
              dialog.current?.close();
            }}
          >
            <EqIcon name="close" size="lg" />
          </button>
        </div>
        <dl className={styles.list}>
          <dt className={styles.label}>Commit</dt>
          <dd className={styles.value}>{build.commit?.slice(0, 7) ?? '–'}</dd>
          <dt className={styles.label}>Datum commitu</dt>
          <dd className={styles.value}>{moment(build.committedAt)}</dd>
          <dt className={styles.label}>Sestaveno</dt>
          <dd className={styles.value}>{moment(build.builtAt)}</dd>
        </dl>
      </dialog>
    </>
  );
}
