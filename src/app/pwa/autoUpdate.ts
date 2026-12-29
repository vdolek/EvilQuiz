import { registerSW } from 'virtual:pwa-register';
import { updateLock } from '@/pwa/updateHold';

/** The time a page that ends has to hand its hold over, such as a crashed quiz to the error dialog. */
const handover = 500;

/** Registers the service worker and moves the app to a new release as soon as no tab holds the update back. */
export function installAutoUpdate() {
  if (!('serviceWorker' in navigator)) {
    return;
  }
  // Another tab may activate the release before this one learns of it.
  if (navigator.serviceWorker.controller) {
    navigator.serviceWorker.addEventListener('controllerchange', () => {
      window.location.reload();
    });
  }
  registerSW({
    immediate: true,
    onNeedRefresh() {
      void update();
    },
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
}

/** Waits until no tab holds the update back, then activates the release; ends only with the reload of the page. */
async function update() {
  for (;;) {
    await navigator.locks.request(updateLock, async () => {
      await new Promise((resolve) => setTimeout(resolve, handover));
      const { pending } = await navigator.locks.query();
      // A hold asked for behind this request goes first.
      if (!pending?.some((lock) => lock.name === updateLock && lock.mode === 'shared')) {
        await activateAndReload();
      }
    });
  }
}

/** Reloads once the waiting release is active, also on a page no service worker controls; settles only when a newer one replaced it. */
async function activateAndReload() {
  const registration = await navigator.serviceWorker.getRegistration();
  const waiting = registration?.waiting;
  await new Promise<void>((resolve) => {
    if (!waiting) {
      window.location.reload();
      return;
    }
    waiting.addEventListener('statechange', () => {
      if (waiting.state === 'activated') {
        window.location.reload();
      } else if (waiting.state === 'redundant') {
        resolve();
      }
    });
    waiting.postMessage({ type: 'SKIP_WAITING' });
  });
}
