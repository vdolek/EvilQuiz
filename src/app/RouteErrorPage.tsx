import { EqButton } from '@/components/eq/EqButton';
import { EqPageHeader } from '@/components/eq/EqPageHeader';

export function RouteErrorPage() {
  return (
    <>
      <EqPageHeader title="Něco se pokazilo" description="Zkuste stránku načíst znovu." />
      <div>
        <EqButton
          onClick={() => {
            window.location.reload();
          }}
        >
          Načíst znovu
        </EqButton>
      </div>
    </>
  );
}
