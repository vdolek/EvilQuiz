import { useEffect } from 'react';
import { useRouteError } from 'react-router';
import { EqButton } from '@/components/eq/EqButton';
import { EqPageHeader } from '@/components/eq/EqPageHeader';
import { showUnexpectedError } from '@/shell/unexpectedError';

/** In place of what failed to render; it stays as the way out once the error dialog is closed. */
export function RouteErrorPage() {
  const error = useRouteError();
  useEffect(() => {
    showUnexpectedError(error);
  }, [error]);

  return (
    <>
      <EqPageHeader title="Něco se pokazilo" description="Zkuste stránku načíst znovu." />
      <div>
        <EqButton
          onClick={() => {
            window.location.reload();
          }}
        >
          Načíst stránku znovu
        </EqButton>
      </div>
    </>
  );
}
