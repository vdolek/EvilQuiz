import { useSyncExternalStore } from 'react';
import { EqButton } from '@/components/eq/EqButton';
import { EqDialog } from '@/components/eq/EqDialog';
import { EqErrorReport } from '@/components/eq/EqErrorReport';
import { EqIcon } from '@/components/eq/EqIcon';
import { useUpdateHold } from '@/pwa/updateHold';
import { reportText } from '@/shell/errorReport';
import { dismissUnexpectedError, unexpectedError } from '@/shell/unexpectedError';

export function ErrorDialog() {
  const report = useSyncExternalStore(unexpectedError.subscribe, unexpectedError.get);
  // The report lives only in memory.
  useUpdateHold(report !== null);

  return (
    <EqDialog
      title="Něco se pokazilo"
      tone="error"
      open={report !== null}
      onClose={dismissUnexpectedError}
      footer={
        <>
          <EqButton variant="secondary" onClick={dismissUnexpectedError}>
            <EqIcon name="close" size="md" />
            Zavřít
          </EqButton>
          <EqButton
            onClick={() => {
              window.location.reload();
            }}
          >
            <EqIcon name="refresh" size="md" />
            Načíst stránku znovu
          </EqButton>
        </>
      }
    >
      {report !== null && (
        <EqErrorReport
          message="Aplikace narazila na chybu, se kterou nepočítala."
          rows={report.rows}
          trace={report.stack}
          text={reportText(report)}
        />
      )}
    </EqDialog>
  );
}
