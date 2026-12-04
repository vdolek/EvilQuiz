import { useState } from 'react';
import { useNavigate, useParams } from 'react-router';
import { EqBreakdown } from '@/components/eq/EqBreakdown';
import { EqButton } from '@/components/eq/EqButton';
import { EqChip } from '@/components/eq/EqChip';
import { EqDateTime } from '@/components/eq/EqDateTime';
import { EqHardToggle } from '@/components/eq/EqHardToggle';
import { EqLinkButton } from '@/components/eq/EqLinkButton';
import { EqMarkdown } from '@/components/eq/EqMarkdown';
import { EqNote } from '@/components/eq/EqNote';
import { EqNotice } from '@/components/eq/EqNotice';
import { EqPageHeader } from '@/components/eq/EqPageHeader';
import { EqResultLayout } from '@/components/eq/EqResultLayout';
import { EqReviewItem } from '@/components/eq/EqReviewItem';
import { EqReviewList } from '@/components/eq/EqReviewList';
import { EqScoreCard } from '@/components/eq/EqScoreCard';
import { EqSourceList } from '@/components/eq/EqSourceList';
import { EqVisible } from '@/components/eq/EqVisible';
import { categories, categoryById, comments } from '@/content/content';
import { useExcluded } from '@/data/exclusions';
import { markHard, useHard } from '@/data/hardQuestions';
import { useQuizResult } from '@/data/quizResults';
import { startRunningQuiz } from '@/data/runningQuiz';
import { NotFoundPage } from '@/pages/NotFoundPage';
import { clock, exhaustedText, optionOrder, pickNext, quizModeNames, quizScope, scoreQuiz } from '@/practice/practice';

const reviewPage = 10;
const commentById = new Map(comments.map((comment) => [comment.id, comment]));
const plural = new Intl.PluralRules('cs');

export function QuizResultPage() {
  const { id = '' } = useParams();
  const navigate = useNavigate();
  const stored = useQuizResult(id);
  const hard = useHard();
  const excluded = useExcluded();
  const [reviewShown, setReviewShown] = useState(reviewPage);
  if (stored === undefined) {
    return null;
  }
  if (stored === null) {
    return <NotFoundPage />;
  }

  const result = scoreQuiz(stored.steps);
  const percent = `${String(Math.round((result.right / Math.max(1, result.total)) * 100))} %`;
  const more = Math.min(reviewPage, result.wrong.length - reviewShown);
  const round = [...new Set(result.wrong.map((answer) => answer.question.id))].filter(
    (questionId) => !excluded?.has(questionId),
  );

  // Starts a quiz of the questions answered wrong here, with its first question drawn.
  function practise() {
    const first = pickNext({ pool: round, last: () => undefined, shown: [], due: new Map(), random: Math.random });
    const question = result.wrong.find((answer) => answer.question.id === first)?.question;
    if (question === undefined) {
      return;
    }
    const inRound = new Set(
      result.wrong.flatMap((answer) => (round.includes(answer.question.id) ? [answer.question.category] : [])),
    );
    void startRunningQuiz({
      categories: categories.flatMap((category) => (inRound.has(category.id) ? [category.id] : [])),
      mode: 'round',
      questions: round,
      steps: [{ questionId: question.id, order: optionOrder(question, Math.random) }],
      position: 0,
      due: [],
      excluded: [],
      exhausted: false,
      startedAt: Date.now(),
    }).then(() => navigate('/kviz'));
  }

  return (
    <EqResultLayout
      header={
        <>
          <title>Výsledek kvízu · EvilQuiz</title>
          <EqPageHeader
            title="Výsledek kvízu"
            description={
              <>
                <EqDateTime at={stored.endedAt} /> · čas {clock(stored.endedAt - stored.startedAt)}
                <EqVisible on="desktop"> · {quizScope(stored.categories)}</EqVisible>
              </>
            }
          />
        </>
      }
      notice={stored.exhausted ? <EqNotice>{exhaustedText}</EqNotice> : undefined}
      actions={
        <>
          {round.length > 0 && (
            <EqButton variant="secondary" disabled={excluded === undefined} onClick={practise}>
              Procvičit chyby z tohoto kola
            </EqButton>
          )}
          <EqLinkButton to="/kviz">Nový kvíz</EqLinkButton>
        </>
      }
      score={
        <EqScoreCard
          tone="neutral"
          badge={quizModeNames[stored.mode]}
          value={result.right}
          max={result.total}
          of={
            <>
              z {result.total}
              <EqVisible on="desktop"> správně</EqVisible> · {percent}
            </>
          }
        >
          <EqVisible on="desktop">
            Počítá se každá odpověď, i u otázky, která se v kole vrátila. Otázka bez odpovědi se nepočítá.
          </EqVisible>
          <EqVisible on="mobile">Počítá se každá odpověď v kole.</EqVisible>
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
            {result.wrong.slice(0, reviewShown).map(({ question, chosen, number, again }) => {
              const comment = commentById.get(question.id);
              const category = categoryById[question.category];
              return (
                <EqReviewItem
                  key={number}
                  number={number}
                  meta={
                    <>
                      <EqChip short={category.short}>{category.name}</EqChip>
                      {again && <EqChip tone="right">Napodruhé správně</EqChip>}
                      {hard !== undefined && (
                        <EqHardToggle
                          hard={hard.has(question.id)}
                          onToggle={(marked) => {
                            void markHard(question.id, marked);
                          }}
                        />
                      )}
                    </>
                  }
                  question={question.text}
                  yours={`Tvoje: ${question.options[chosen] ?? ''}`}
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
