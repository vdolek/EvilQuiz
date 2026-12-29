import { useEffect, useEffectEvent, useState } from 'react';
import { useNavigate } from 'react-router';
import { EqActionBar } from '@/components/eq/EqActionBar';
import { EqButton } from '@/components/eq/EqButton';
import { EqCheckList } from '@/components/eq/EqCheckList';
import { EqChip } from '@/components/eq/EqChip';
import { EqChoice } from '@/components/eq/EqChoice';
import { EqChoiceList } from '@/components/eq/EqChoiceList';
import { EqCountList } from '@/components/eq/EqCountList';
import { EqDialog } from '@/components/eq/EqDialog';
import { EqFacts } from '@/components/eq/EqFacts';
import { EqFormFooter } from '@/components/eq/EqFormFooter';
import { EqHalves } from '@/components/eq/EqHalves';
import { EqHint } from '@/components/eq/EqHint';
import { EqIcon } from '@/components/eq/EqIcon';
import { EqKbd } from '@/components/eq/EqKbd';
import { EqMobileHeader } from '@/components/eq/EqMobileHeader';
import { EqNarrow } from '@/components/eq/EqNarrow';
import { EqPageHeader } from '@/components/eq/EqPageHeader';
import { EqPanel } from '@/components/eq/EqPanel';
import { EqProgress } from '@/components/eq/EqProgress';
import { EqQuestionGrid } from '@/components/eq/EqQuestionGrid';
import { EqQuestionMeta } from '@/components/eq/EqQuestionMeta';
import { EqQuestionText } from '@/components/eq/EqQuestionText';
import { EqSessionBar } from '@/components/eq/EqSessionBar';
import { EqStat } from '@/components/eq/EqStat';
import { EqStatRow } from '@/components/eq/EqStatRow';
import { EqTestLayout } from '@/components/eq/EqTestLayout';
import { EqTestRun } from '@/components/eq/EqTestRun';
import { EqTestRuns } from '@/components/eq/EqTestRuns';
import { EqTimerPill } from '@/components/eq/EqTimerPill';
import { EqVisible } from '@/components/eq/EqVisible';
import { categories, categoryById } from '@/content/content';
import type { TestResult } from '@/data/db';
import { useExcluded } from '@/data/exclusions';
import { saveRunningTest, startRunningTest, useRunningTest } from '@/data/runningTest';
import { finishTest, useTestResults } from '@/data/testResults';
import { leftToFocus } from '@/practice/keys';
import {
  clock,
  drawTest,
  passShare,
  restoreItems,
  scoreTest,
  testDuration,
  testMinutes,
  passMark,
  points,
  testCounts,
  type TestItem,
} from '@/practice/practice';
import { useUpdateHold } from '@/pwa/updateHold';

const resultPage = 10;
const plural = new Intl.PluralRules('cs');

interface Test {
  items: TestItem[];
  /** The chosen original option index of each item. */
  answers: (number | undefined)[];
  current: number;
  startedAt: number;
  submittedAt?: number;
}

/** The score of a stored test, nothing where a question is no longer in the content. */
function scoreOf(result: TestResult) {
  const items = restoreItems(result.items);
  return items === undefined ? undefined : scoreTest(items, result.answers);
}

function start(excluded: ReadonlySet<string>): Test {
  return { items: drawTest(Math.random, excluded), answers: [], current: 0, startedAt: Date.now() };
}

export function PracticeTestPage() {
  const navigate = useNavigate();
  const [local, setLocal] = useState<Test>();
  const [now, setNow] = useState(() => Date.now());
  const [gridOpen, setGridOpen] = useState(false);
  const [confirming, setConfirming] = useState(false);
  const [resultsShown, setResultsShown] = useState(resultPage);
  const stored = useRunningTest();
  const results = useTestResults();
  const excluded = useExcluded();

  // A test left running before a reload or a visit to another page goes on with its clock.
  const storedItems = stored ? restoreItems(stored.items) : undefined;
  // The local copy is ahead of the stored one until another tab ends or replaces the test.
  const test =
    local !== undefined && (local.submittedAt !== undefined || local.startedAt === stored?.startedAt)
      ? local
      : stored && storedItems
        ? { items: storedItems, answers: stored.answers, current: stored.current, startedAt: stored.startedAt }
        : undefined;
  const running = test !== undefined && test.submittedAt === undefined;
  // Also while a submitted test is being stored.
  useUpdateHold(test !== undefined);

  function update(next: Test) {
    setLocal(next);
    void saveRunningTest({
      items: next.items.map((item) => ({ questionId: item.question.id, order: item.order })),
      answers: next.answers,
      current: next.current,
      startedAt: next.startedAt,
    });
  }

  function submit(test: Test) {
    const submittedAt = Math.min(Date.now(), test.startedAt + testDuration);
    setLocal({ ...test, submittedAt });
    setGridOpen(false);
    setConfirming(false);
    void finishTest(
      {
        items: test.items.map((item) => ({ questionId: item.question.id, order: item.order })),
        answers: test.answers,
        startedAt: test.startedAt,
        submittedAt,
      },
      test.items.flatMap((item, index) => {
        const chosen = test.answers[index];
        return chosen === undefined
          ? []
          : [
              {
                questionId: item.question.id,
                chosen,
                correct: chosen === item.question.correct,
                mode: 'test' as const,
              },
            ];
      }),
    ).then((id) => navigate(`/cvicny-test/${String(id)}`));
  }

  // Asks first while some question is unanswered.
  function requestSubmit(test: Test) {
    if (test.items.every((_, index) => test.answers[index] !== undefined)) {
      submit(test);
    } else {
      setConfirming(true);
    }
  }

  // Choosing the chosen option again clears the answer.
  function choose(test: Test, original: number) {
    const answers = [...test.answers];
    answers[test.current] = answers[test.current] === original ? undefined : original;
    update({ ...test, answers });
  }

  function go(test: Test, index: number) {
    if (index >= 0 && index < test.items.length) {
      update({ ...test, current: index });
    }
  }

  const tick = useEffectEvent(() => {
    if (test === undefined) {
      return;
    }
    const time = Date.now();
    if (time >= test.startedAt + testDuration) {
      submit(test);
    } else {
      setNow(time);
    }
  });
  const onKey = useEffectEvent((event: KeyboardEvent) => {
    if (test === undefined || confirming || gridOpen || leftToFocus(event)) {
      return;
    }
    const option = test.items[test.current]?.order[Number(event.key) - 1];
    if (/^[1-4]$/.test(event.key) && option !== undefined) {
      choose(test, option);
    } else if (event.key === 'Enter' || event.key === 'ArrowRight') {
      event.preventDefault();
      go(test, test.current + 1);
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      go(test, test.current - 1);
    }
  });
  useEffect(() => {
    if (!running) {
      return;
    }
    const timer = window.setInterval(tick, 1000);
    window.addEventListener('keydown', onKey);
    return () => {
      window.clearInterval(timer);
      window.removeEventListener('keydown', onKey);
    };
  }, [running]);

  if (test === undefined) {
    if (stored === undefined || results === undefined) {
      return null;
    }
    const scored = results.flatMap((result) => {
      const score = scoreOf(result);
      return score === undefined ? [] : [{ result, ...score }];
    });
    const passedCount = scored.filter((entry) => entry.passed).length;
    const best = Math.max(0, ...scored.map((entry) => entry.score));
    const counts = testCounts(excluded ?? new Set());
    const questionCount = counts.reduce((sum, entry) => sum + entry.count, 0);
    const questionForm = plural.select(questionCount);
    const moreResults = Math.min(resultPage, scored.length - resultsShown);
    return (
      <EqNarrow>
        <EqPageHeader
          title="Cvičný test"
          description={
            <>
              <EqVisible on="desktop">
                Test nanečisto podle metodiky: náhodné otázky z minulých testů v daném poměru kategorií.
              </EqVisible>
              <EqVisible on="mobile">Test nanečisto podle metodiky z otázek minulých testů.</EqVisible>
            </>
          }
        />
        <EqPanel form>
          <EqFacts
            facts={[
              {
                value: String(questionCount),
                label: questionForm === 'one' ? 'otázka' : questionForm === 'few' ? 'otázky' : 'otázek',
              },
              { value: `${String(testMinutes)} min`, label: 'časový limit' },
              {
                value: points(passMark(questionCount)),
                label: (
                  <>
                    k úspěchu<EqVisible on="desktop"> ({String(passShare * 100)} %)</EqVisible>
                  </>
                ),
              },
            ]}
          />
          <EqHalves>
            <EqCountList
              title="Otázky podle kategorií"
              rows={counts.map(({ category, count }) => ({ label: category.name, count }))}
            />
            <EqCheckList
              title="Pravidla"
              items={[
                'Odpovědi a komentáře uvidíš až po odevzdání.',
                'Mezi otázkami se můžeš volně vracet a odpověď změnit nebo zrušit.',
                `Po uplynutí ${String(testMinutes)} minut se test odevzdá sám.`,
                'Nezodpovězená otázka je za 0 bodů.',
              ]}
            />
          </EqHalves>
          <EqFormFooter
            hint={
              <>
                Odpovídáš klávesami <EqKbd>1</EqKbd>–<EqKbd>4</EqKbd>, šipky přepínají otázky.
              </>
            }
          >
            <EqButton
              size="lg"
              disabled={excluded === undefined}
              onClick={() => {
                const next = start(excluded ?? new Set());
                void startRunningTest({
                  items: next.items.map((item) => ({ questionId: item.question.id, order: item.order })),
                  answers: next.answers,
                  current: next.current,
                  startedAt: next.startedAt,
                });
                setNow(next.startedAt);
              }}
            >
              Začít test
              <EqIcon name="arrowRight" size="lg" />
            </EqButton>
          </EqFormFooter>
        </EqPanel>
        {scored.length > 0 && (
          <EqTestRuns
            title="Poslední testy"
            summary={`Nad hranicí ${String(passedCount)} z ${String(scored.length)} · nejlepší ${points(best)}`}
            more={
              moreResults > 0 && (
                <EqButton
                  variant="ghost"
                  onClick={() => {
                    setResultsShown(resultsShown + resultPage);
                  }}
                >
                  {plural.select(moreResults) === 'other'
                    ? `Zobrazit dalších ${String(moreResults)}`
                    : `Zobrazit další ${String(moreResults)}`}
                </EqButton>
              )
            }
          >
            {scored.slice(0, resultsShown).map(({ result, score, passed }) => (
              <EqTestRun
                key={result.id}
                to={`/cvicny-test/${String(result.id)}`}
                at={result.submittedAt}
                detail={`čas ${clock(result.submittedAt - result.startedAt)}`}
                score={score}
                max={result.items.length}
                tone={passed ? 'passed' : 'failed'}
                badge={passed ? 'Nad hranicí' : 'Pod hranicí'}
              />
            ))}
          </EqTestRuns>
        )}
      </EqNarrow>
    );
  }

  if (test.submittedAt !== undefined) {
    return null;
  }

  const total = test.items.length;
  const item = test.items[test.current];
  const answeredCount = test.answers.filter((answer) => answer !== undefined).length;
  const answered = test.items.map((_, index) => test.answers[index] !== undefined);
  const remaining = clock(test.startedAt + testDuration - now);
  const position = `Otázka ${String(test.current + 1)} z ${String(total)}`;
  const ranges = categories
    .flatMap((category) => {
      const first = test.items.findIndex((entry) => entry.question.category === category.id);
      const count = test.items.filter((entry) => entry.question.category === category.id).length;
      return count === 0 ? [] : [`${String(first + 1)}–${String(first + count)} ${category.name}`];
    })
    .join(' · ');
  if (item === undefined) {
    return null;
  }
  const chosen = test.answers[test.current];

  return (
    <EqTestLayout
      aside={
        <>
          <EqStatRow>
            <EqStat label="Zbývá" timer>
              {remaining}
            </EqStat>
            <EqStat label="Zodpovězeno">{`${String(answeredCount)} z ${String(total)}`}</EqStat>
          </EqStatRow>
          <EqQuestionGrid
            label="Otázky testu"
            answered={answered}
            current={test.current}
            onSelect={(index) => {
              go(test, index);
            }}
          />
          <EqHint small>{ranges}</EqHint>
          <EqButton
            onClick={() => {
              requestSubmit(test);
            }}
          >
            Odevzdat test
          </EqButton>
        </>
      }
    >
      <EqMobileHeader
        title="Cvičný test"
        hidesTabs
        end={
          <>
            <EqTimerPill>{remaining}</EqTimerPill>
            <EqButton
              variant="ghost"
              onClick={() => {
                requestSubmit(test);
              }}
            >
              Odevzdat
            </EqButton>
          </>
        }
        below={
          <>
            <EqProgress
              label={position}
              detail={`zodpovězeno ${String(answeredCount)}`}
              value={answeredCount}
              max={total}
            />
            <EqButton
              variant="ghost"
              onClick={() => {
                setGridOpen(true);
              }}
            >
              <EqIcon name="list" size="md" />
              Všechny
            </EqButton>
          </>
        }
      />
      <EqSessionBar title="Cvičný test" detail="Odpovědi uvidíš až po odevzdání." />
      <EqPanel>
        <EqQuestionMeta label={position}>
          <EqChip>{categoryById[item.question.category].name}</EqChip>
        </EqQuestionMeta>
        <EqQuestionText size="test" focused>
          {item.question.text}
        </EqQuestionText>
        <EqChoiceList>
          {item.order.map((original, index) => (
            <EqChoice
              key={original}
              number={index + 1}
              selected={original === chosen}
              onSelect={() => {
                choose(test, original);
              }}
            >
              {item.question.options[original] ?? ''}
            </EqChoice>
          ))}
        </EqChoiceList>
        <EqHint only="mobile">Odpovědi uvidíš až po odevzdání. Mezi otázkami se můžeš volně vracet.</EqHint>
        <EqActionBar variant="pager">
          <EqButton
            variant="secondary"
            disabled={test.current === 0}
            onClick={() => {
              go(test, test.current - 1);
            }}
          >
            <EqIcon name="chevronLeft" size="md" />
            Předchozí
          </EqButton>
          <EqButton
            disabled={test.current === total - 1}
            onClick={() => {
              go(test, test.current + 1);
            }}
          >
            Další
            <EqIcon name="chevronRight" size="md" />
          </EqButton>
        </EqActionBar>
      </EqPanel>
      <EqDialog
        title="Otázky testu"
        open={gridOpen}
        onClose={() => {
          setGridOpen(false);
        }}
      >
        <EqQuestionGrid
          label="Otázky testu"
          answered={answered}
          current={test.current}
          onSelect={(index) => {
            go(test, index);
            setGridOpen(false);
          }}
        />
      </EqDialog>
      <EqDialog
        title="Odevzdat test?"
        open={confirming}
        onClose={() => {
          setConfirming(false);
        }}
        actions={
          <>
            <EqButton
              variant="secondary"
              onClick={() => {
                setConfirming(false);
              }}
            >
              Pokračovat v testu
            </EqButton>
            <EqButton
              onClick={() => {
                submit(test);
              }}
            >
              Odevzdat
            </EqButton>
          </>
        }
      >
        Nezodpovězených otázek: <strong>{`${String(total - answeredCount)} z ${String(total)}`}</strong>. Každá je za 0
        bodů. Do konce zbývá {remaining}.
      </EqDialog>
    </EqTestLayout>
  );
}
