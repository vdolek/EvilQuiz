import { useRegisterSW } from 'virtual:pwa-register/react';
import { EqButton } from '@/components/eq/EqButton';
import styles from './UpdatePrompt.module.css';

export function UpdatePrompt() {
  const {
    needRefresh: [needRefresh, setNeedRefresh],
  } = useRegisterSW({
    // An open app looks for a new release hourly and whenever it comes back to the foreground.
    onRegisteredSW(_url, registration) {
      if (registration === undefined) {
        return;
      }
      const check = () => {
        registration.update().catch(() => undefined);
      };
      window.setInterval(check, 60 * 60 * 1000);
      document.addEventListener('visibilitychange', () => {
        if (document.visibilityState === 'visible') {
          check();
        }
      });
    },
  });

  if (!needRefresh) {
    return null;
  }

  return (
    <div role="status" className={styles.prompt}>
      <div className={styles.panel}>
        <p>Je k dispozici nová verze aplikace.</p>
        <div className={styles.actions}>
          <EqButton
            onClick={() => {
              // Reloads once the waiting release is active, also on a page no service worker controls.
              void (async () => {
                const registration = await navigator.serviceWorker.getRegistration();
                const waiting = registration?.waiting;
                if (!waiting) {
                  window.location.reload();
                  return;
                }
                waiting.addEventListener('statechange', () => {
                  if (waiting.state === 'activated') {
                    window.location.reload();
                  }
                });
                waiting.postMessage({ type: 'SKIP_WAITING' });
              })();
            }}
          >
            Aktualizovat
          </EqButton>
          <EqButton
            variant="secondary"
            onClick={() => {
              setNeedRefresh(false);
            }}
          >
            Později
          </EqButton>
        </div>
      </div>
    </div>
  );
}
