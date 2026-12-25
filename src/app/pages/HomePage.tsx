import { useState } from 'react';
import { build } from '@/build';
import { EqActionLink } from '@/components/eq/EqActionLink';
import { EqButton } from '@/components/eq/EqButton';
import { EqCategoryTable } from '@/components/eq/EqCategoryTable';
import { EqDateTime } from '@/components/eq/EqDateTime';
import { EqDefinitionList } from '@/components/eq/EqDefinitionList';
import { EqDialog } from '@/components/eq/EqDialog';
import { EqIcon } from '@/components/eq/EqIcon';
import { EqLinkButton } from '@/components/eq/EqLinkButton';
import { EqOverviewLayout } from '@/components/eq/EqOverviewLayout';
import { EqPageHeader } from '@/components/eq/EqPageHeader';
import { EqProgressSummary } from '@/components/eq/EqProgressSummary';
import { EqTextButton } from '@/components/eq/EqTextButton';
import { EqVisible } from '@/components/eq/EqVisible';
import { questions, tests } from '@/content/content';
import { useStats } from '@/data/answers';
import { useExcluded } from '@/data/exclusions';
import { testCounts } from '@/practice/practice';

const plural = new Intl.PluralRules('cs');
const numberFormat = new Intl.NumberFormat('cs');
const percentFormat = new Intl.NumberFormat('cs', { style: 'percent' });
const years = tests.map((test) => test.id.slice(0, 4)).sort();
const span = `${years[0] ?? ''}–${years.at(-1) ?? ''}`;

function rate(right: number, answered: number) {
  return answered === 0 ? '–' : percentFormat.format(right / answered);
}

function forms(count: number, one: string, few: string, other: string) {
  const form = plural.select(count);
  return form === 'one' ? one : form === 'few' ? few : other;
}

export function HomePage() {
  const stats = useStats();
  const [aboutOpen, setAboutOpen] = useState(false);
  const excluded = useExcluded();
  const testQuestions = testCounts(excluded ?? new Set()).reduce((sum, entry) => sum + entry.count, 0);
  if (stats === undefined) {
    return null;
  }

  const wrong = stats.answered - stats.right;
  const wrongQuestions = forms(wrong, 'otázka', 'otázky', 'otázek');
  return (
    <EqOverviewLayout
      header={
        <EqPageHeader
          title="Přehled"
          description={
            <>
              <EqVisible on="desktop">
                Otázky z {tests.length} písemných testů pro právní čekatele, {span}.
              </EqVisible>
              <EqVisible on="mobile">
                Otázky z {tests.length} písemných testů, {span}.
              </EqVisible>
            </>
          }
        />
      }
      progress={
        <EqProgressSummary
          title="Tvůj postup"
          value={stats.answered}
          max={questions.length}
          of={`z ${String(questions.length)} otázek zodpovězeno`}
          stats={[
            {
              value: rate(stats.right, stats.answered),
              label: (
                <>
                  <EqVisible on="desktop">úspěšnost posledních odpovědí</EqVisible>
                  <EqVisible on="mobile">úspěšnost</EqVisible>
                </>
              ),
            },
            {
              value: numberFormat.format(stats.answers),
              label: (
                <>
                  <EqVisible on="desktop">
                    {forms(stats.answers, 'odpověď celkem', 'odpovědi celkem', 'odpovědí celkem')}
                  </EqVisible>
                  <EqVisible on="mobile">{forms(stats.answers, 'odpověď', 'odpovědi', 'odpovědí')}</EqVisible>
                </>
              ),
            },
            {
              value: numberFormat.format(wrong),
              label: (
                <>
                  <EqVisible on="desktop">{wrongQuestions} naposledy špatně</EqVisible>
                  <EqVisible on="mobile">naposledy špatně</EqVisible>
                </>
              ),
            },
          ]}
        />
      }
      actions={
        <>
          <EqLinkButton to="/kviz" size="xl">
            Spustit kvíz
            <EqIcon name="arrowRight" size="lg" />
          </EqLinkButton>
          <EqActionLink
            to="/cvicny-test"
            icon="clock"
            title="Cvičný test"
            detail={
              <>
                {testQuestions} otázek a 60 minut
                <EqVisible on="desktop">, jako u zkoušky</EqVisible>
              </>
            }
          />
          <EqActionLink
            to="/kviz?rezim=chyby"
            icon="repeat"
            title="Opakovat chyby"
            detail={`${String(wrong)} ${wrongQuestions} s chybnou poslední odpovědí`}
          />
          <EqActionLink
            to="/otazky"
            icon="list"
            title="Procházet otázky"
            detail={
              <>
                <EqVisible on="desktop">Hledání, filtry, komentáře a zdroje</EqVisible>
                <EqVisible on="mobile">Hledání, filtry a komentáře</EqVisible>
              </>
            }
          />
        </>
      }
      categories={
        <EqCategoryTable
          title="Podle kategorií"
          note={
            stats.weakest &&
            `Nejslabší: ${stats.weakest.category.name}, ${rate(stats.weakest.right, stats.weakest.answered)}`
          }
          rows={stats.byCategory.map((tally) => ({
            label: tally.category.name,
            seen: tally.answered,
            total: tally.questions,
            rate: rate(tally.right, tally.answered),
          }))}
        />
      }
      note="Všechna data zůstávají jen v tomto prohlížeči. Aplikace funguje i offline."
      version={
        <>
          <EqTextButton
            aria-haspopup="dialog"
            onClick={() => {
              setAboutOpen(true);
            }}
          >
            Verze {build.version}
          </EqTextButton>
          <EqDialog
            title="O aplikaci"
            open={aboutOpen}
            tone="info"
            onClose={() => {
              setAboutOpen(false);
            }}
            control={
              <EqDefinitionList
                items={[
                  { label: 'Verze', value: build.version },
                  ...(build.commit === null ? [] : [{ label: 'Commit', value: build.commit.slice(0, 7) }]),
                  ...(build.committedAt === null
                    ? []
                    : [{ label: 'Datum commitu', value: <EqDateTime at={Date.parse(build.committedAt)} /> }]),
                  ...(build.builtAt === null
                    ? []
                    : [{ label: 'Sestaveno', value: <EqDateTime at={Date.parse(build.builtAt)} /> }]),
                ]}
              />
            }
            actions={
              <EqButton
                variant="secondary"
                size="tall"
                onClick={() => {
                  setAboutOpen(false);
                }}
              >
                Zavřít
              </EqButton>
            }
          />
        </>
      }
    />
  );
}
