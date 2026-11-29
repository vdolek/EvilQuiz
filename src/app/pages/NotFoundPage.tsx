import { EqLinkButton } from '@/components/eq/EqLinkButton';
import { EqPageHeader } from '@/components/eq/EqPageHeader';

export function NotFoundPage() {
  return (
    <>
      <EqPageHeader title="Stránka nenalezena" description="Tato stránka neexistuje." />
      <div>
        <EqLinkButton to="/">Zpět na úvod</EqLinkButton>
      </div>
    </>
  );
}
