import { useRegisterSW } from 'virtual:pwa-register/react';
import { EqButton } from '@/components/eq/EqButton';
import styles from './UpdatePrompt.module.css';

export function UpdatePrompt() {
  const {
    needRefresh: [needRefresh, setNeedRefresh],
    updateServiceWorker,
  } = useRegisterSW();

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
              void updateServiceWorker();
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
