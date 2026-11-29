import { useRegisterSW } from 'virtual:pwa-register/react';
import { Button } from '@/components/ui/button';

export function UpdatePrompt() {
  const {
    needRefresh: [needRefresh, setNeedRefresh],
    updateServiceWorker,
  } = useRegisterSW();

  if (!needRefresh) {
    return null;
  }

  return (
    <div
      role="status"
      className="fixed inset-x-0 bottom-0 z-20 p-4 pb-[max(1rem,env(safe-area-inset-bottom))] md:inset-x-auto md:right-0"
    >
      <div className="flex flex-col gap-3 rounded-xl border bg-popover p-4 text-popover-foreground shadow-lg md:w-96">
        <p className="text-sm">Je k dispozici nová verze aplikace.</p>
        <div className="flex gap-2">
          <Button
            size="lg"
            className="min-h-11 flex-1"
            onClick={() => {
              void updateServiceWorker();
            }}
          >
            Aktualizovat
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="min-h-11 flex-1"
            onClick={() => {
              setNeedRefresh(false);
            }}
          >
            Později
          </Button>
        </div>
      </div>
    </div>
  );
}
