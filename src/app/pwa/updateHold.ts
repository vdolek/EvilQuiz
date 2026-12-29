import { useEffect } from 'react';

/** Held shared by every tab that must not reload now; the update takes it exclusively. */
export const updateLock = 'evilquiz-update';

/** Holds back the update of the app, in every tab, while `held`. */
export function useUpdateHold(held: boolean) {
  useEffect(() => {
    if (!held || !('locks' in navigator)) {
      return;
    }
    let release: () => void = () => undefined;
    const released = new Promise<void>((resolve) => {
      release = resolve;
    });
    void navigator.locks.request(updateLock, { mode: 'shared' }, () => released);
    return () => {
      release();
    };
  }, [held]);
}
