import { EqCard } from '@/components/eq/EqCard';
import { EqPageHeader } from '@/components/eq/EqPageHeader';

export function HomePage() {
  return (
    <>
      <EqPageHeader title="Ahoj světe!" description="EvilQuiz je zatím prázdný. Brzy tu budou testové otázky." />
      <EqCard>
        <p>Všechna data zůstávají jen v tomto prohlížeči a aplikace funguje i offline.</p>
      </EqCard>
    </>
  );
}
