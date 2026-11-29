import { useEffect, useEffectEvent, useState } from 'react';
import { EqActionBar } from '@/components/eq/EqActionBar';
import { EqBreakdown } from '@/components/eq/EqBreakdown';
import { EqButton } from '@/components/eq/EqButton';
import { EqChip } from '@/components/eq/EqChip';
import { EqChoice } from '@/components/eq/EqChoice';
import { EqChoiceList } from '@/components/eq/EqChoiceList';
import { EqDialog } from '@/components/eq/EqDialog';
import { EqHint } from '@/components/eq/EqHint';
import { EqIcon } from '@/components/eq/EqIcon';
import { EqLinkButton } from '@/components/eq/EqLinkButton';
import { EqMarkdown } from '@/components/eq/EqMarkdown';
import { EqMobileHeader } from '@/components/eq/EqMobileHeader';
import { EqNote } from '@/components/eq/EqNote';
import { EqPageHeader } from '@/components/eq/EqPageHeader';
import { EqPanel } from '@/components/eq/EqPanel';
import { EqProgress } from '@/components/eq/EqProgress';
import { EqQuestionGrid } from '@/components/eq/EqQuestionGrid';
import { EqQuestionMeta } from '@/components/eq/EqQuestionMeta';
import { EqQuestionText } from '@/components/eq/EqQuestionText';
import { EqResultLayout } from '@/components/eq/EqResultLayout';
import { EqReviewItem } from '@/components/eq/EqReviewItem';
import { EqReviewList } from '@/components/eq/EqReviewList';
import { EqScoreCard } from '@/components/eq/EqScoreCard';
import { EqSessionBar } from '@/components/eq/EqSessionBar';
import { EqSourceList } from '@/components/eq/EqSourceList';
import { EqStat } from '@/components/eq/EqStat';
import { EqStatRow } from '@/components/eq/EqStatRow';
import { EqTestLayout } from '@/components/eq/EqTestLayout';
import { EqTimerPill } from '@/components/eq/EqTimerPill';
import { EqVisible } from '@/components/eq/EqVisible';
import { categories, categoryById, comments } from '@/content/content';
import { addAnswers } from '@/data/answers';
import { leftToFocus } from '@/practice/keys';
import { drawTest, passShare, scoreTest, type TestItem } from '@/practice/practice';

const duration = 60 * 60 * 1000;
const reviewPage = 10;
const commentById = new Map(comments.map((comment) => [comment.id, comment]));
const plural = new Intl.PluralRules('cs');
const ranges = categories
  .map((category, index) => {
    const first = categories.slice(0, index).reduce((sum, previous) => sum + previous.count, 1);
    return `${String(first)}–${String(first + category.count - 1)} ${category.name}`;
  })
  .join(' · ');

// An in-progress test is not kept across a reload.
interface Test {
  items: TestItem[];
  /** The chosen original option index of each item. */
  answers: (number | undefined)[];
  current: number;
  startedAt: number;
  submittedAt?: number;
}

function start(): Test {
  return { items: drawTest(Math.random), answers: [], current: 0, startedAt: Date.now() };
}

function clock(ms: number) {
  const seconds = Math.max(0, Math.ceil(ms / 1000));
  return `${String(Math.floor(seconds / 60))}:${String(seconds % 60).padStart(2, '0')}`;
}

export function PracticeTestPage() {
  const [test, setTest] = useState(start);
  const [now, setNow] = useState(test.startedAt);
  const [gridOpen, setGridOpen] = useState(false);
  const [reviewShown, setReviewShown] = useState(reviewPage);
  const running = test.submittedAt === undefined;

  function submit() {
    const submittedAt = Math.min(Date.now(), test.startedAt + duration);
    void addAnswers(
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
    );
    setTest({ ...test, submittedAt });
    setGridOpen(false);
  }

  function choose(original: number) {
    const answers = [...test.answers];
    answers[test.current] = original;
    setTest({ ...test, answers });
  }

  function go(index: number) {
    if (index >= 0 && index < test.items.length) {
      setTest({ ...test, current: index });
    }
  }

  const tick = useEffectEvent(() => {
    const time = Date.now();
    if (time >= test.startedAt + duration) {
      submit();
    } else {
      setNow(time);
    }
  });
  const onKey = useEffectEvent((event: KeyboardEvent) => {
    if (leftToFocus(event)) {
      return;
    }
    const option = test.items[test.current]?.order[Number(event.key) - 1];
    if (/^[1-4]$/.test(event.key) && option !== undefined) {
      choose(option);
    } else if (event.key === 'Enter' || event.key === 'ArrowRight') {
      event.preventDefault();
      go(test.current + 1);
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      go(test.current - 1);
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

  if (test.submittedAt !== undefined) {
    const result = scoreTest(test.items, test.answers);
    const total = test.items.length;
    const percent = `${String(Math.round((result.score / total) * 100))} %`;
    const threshold = Math.ceil(total * passShare);
    const date = new Date(test.submittedAt);
    const when = `${String(date.getDate())}. ${String(date.getMonth() + 1)}. ${String(date.getFullYear())}, ${String(date.getHours())}:${String(date.getMinutes()).padStart(2, '0')}`;
    const more = Math.min(reviewPage, result.wrong.length - reviewShown);
    return (
      <EqResultLayout
        header={
          <EqPageHeader
            title="Výsledek cvičného testu"
            description={
              <>
                {when} · čas {clock(test.submittedAt - test.startedAt)}
                <EqVisible on="desktop"> z {clock(duration)}</EqVisible>
              </>
            }
          />
        }
        actions={
          <>
            <EqLinkButton variant="secondary" to="/kviz?rezim=chyby">
              Procvičit chyby v kvízu
            </EqLinkButton>
            <EqButton
              onClick={() => {
                const next = start();
                setTest(next);
                setNow(next.startedAt);
                setReviewShown(reviewPage);
              }}
            >
              Nový cvičný test
            </EqButton>
          </>
        }
        score={
          <EqScoreCard
            passed={result.passed}
            badge={`${result.passed ? 'Nad hranicí' : 'Pod hranicí'} ${String(passShare * 100)} %`}
            value={result.score}
            max={total}
            of={
              <>
                z {total}
                <EqVisible on="desktop"> bodů</EqVisible> · {percent}
              </>
            }
            markLabel={`hranice ${String(threshold)} bodů`}
          >
            <EqVisible on="desktop">
              Podle metodiky postupuje dál jen ten, kdo má aspoň {passShare * 100} % ({threshold} bodů). Nezodpovězená
              otázka je za 0 bodů.
            </EqVisible>
            <EqVisible on="mobile">
              Hranice úspěchu je {passShare * 100} %, tedy {threshold} bodů.
            </EqVisible>
          </EqScoreCard>
        }
        breakdown={
          <EqBreakdown
            title="Podle kategorií"
            rows={result.byCategory.map((entry) => ({
              label: entry.category.name,
              value: entry.right,
              max: entry.total,
            }))}
          />
        }
        review={
          result.wrong.length > 0 && (
            <EqReviewList
              title={`Chybné odpovědi (${String(result.wrong.length)})`}
              more={
                more > 0 && (
                  <EqButton
                    variant="ghost"
                    onClick={() => {
                      setReviewShown(reviewShown + reviewPage);
                    }}
                  >
                    {plural.select(more) === 'other'
                      ? `Zobrazit dalších ${String(more)}`
                      : `Zobrazit další ${String(more)}`}
                  </EqButton>
                )
              }
            >
              {result.wrong.slice(0, reviewShown).map((index) => {
                const question = test.items[index]?.question;
                if (question === undefined) {
                  return null;
                }
                const chosen = test.answers[index];
                const comment = commentById.get(question.id);
                const category = categoryById[question.category];
                return (
                  <EqReviewItem
                    key={question.id}
                    number={index + 1}
                    meta={<EqChip short={category.short}>{category.name}</EqChip>}
                    question={question.text}
                    yours={chosen === undefined ? 'Bez odpovědi' : `Tvoje: ${question.options[chosen] ?? ''}`}
                    correct={`Správně: ${question.options[question.correct] ?? ''}`}
                  >
                    {comment?.warning !== undefined && (
                      <EqNote title="Pozor">
                        <EqMarkdown>{comment.warning}</EqMarkdown>
                      </EqNote>
                    )}
                    {comment !== undefined && <EqMarkdown>{comment.comment}</EqMarkdown>}
                    {comment !== undefined && comment.sources.length > 0 && <EqSourceList sources={comment.sources} />}
                  </EqReviewItem>
                );
              })}
            </EqReviewList>
          )
        }
      />
    );
  }

  const total = test.items.length;
  const item = test.items[test.current];
  const answeredCount = test.answers.filter((answer) => answer !== undefined).length;
  const answered = test.items.map((_, index) => test.answers[index] !== undefined);
  const remaining = clock(test.startedAt + duration - now);
  const position = `Otázka ${String(test.current + 1)} z ${String(total)}`;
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
          <EqQuestionGrid label="Otázky testu" answered={answered} current={test.current} onSelect={go} />
          <EqHint small>{ranges}</EqHint>
          <EqButton onClick={submit}>Odevzdat test</EqButton>
        </>
      }
    >
      <EqMobileHeader
        title="Cvičný test"
        hidesTabs
        end={
          <>
            <EqTimerPill>{remaining}</EqTimerPill>
            <EqButton variant="ghost" onClick={submit}>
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
        <EqQuestionText size="quiz">{item.question.text}</EqQuestionText>
        <EqChoiceList>
          {item.order.map((original, index) => (
            <EqChoice
              key={original}
              number={index + 1}
              selected={original === chosen}
              onSelect={() => {
                choose(original);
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
              go(test.current - 1);
            }}
          >
            <EqIcon name="chevronLeft" size="md" />
            Předchozí
          </EqButton>
          <EqButton
            disabled={test.current === total - 1}
            onClick={() => {
              go(test.current + 1);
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
            go(index);
            setGridOpen(false);
          }}
        />
      </EqDialog>
    </EqTestLayout>
  );
}
