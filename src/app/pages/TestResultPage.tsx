import { useState } from 'react';
import { useParams } from 'react-router';
import { EqBreakdown } from '@/components/eq/EqBreakdown';
import { EqButton } from '@/components/eq/EqButton';
import { EqChip } from '@/components/eq/EqChip';
import { EqDateTime } from '@/components/eq/EqDateTime';
import { EqHardToggle } from '@/components/eq/EqHardToggle';
import { EqLinkButton } from '@/components/eq/EqLinkButton';
import { EqMarkdown } from '@/components/eq/EqMarkdown';
import { EqNote } from '@/components/eq/EqNote';
import { EqPageHeader } from '@/components/eq/EqPageHeader';
import { EqResultLayout } from '@/components/eq/EqResultLayout';
import { EqReviewItem } from '@/components/eq/EqReviewItem';
import { EqReviewList } from '@/components/eq/EqReviewList';
import { EqScoreCard } from '@/components/eq/EqScoreCard';
import { EqSourceList } from '@/components/eq/EqSourceList';
import { EqVisible } from '@/components/eq/EqVisible';
import { categoryById, comments } from '@/content/content';
import { markHard, useHard } from '@/data/hardQuestions';
import { useTestResult } from '@/data/testResults';
import { NotFoundPage } from '@/pages/NotFoundPage';
import { clock, passMark, passShare, points, restoreItems, scoreTest, testDuration } from '@/practice/practice';

const reviewPage = 10;
const commentById = new Map(comments.map((comment) => [comment.id, comment]));
const plural = new Intl.PluralRules('cs');

export function TestResultPage() {
  const { id = '' } = useParams();
  const stored = useTestResult(id);
  const hard = useHard();
  const [reviewShown, setReviewShown] = useState(reviewPage);
  if (stored === undefined) {
    return null;
  }
  const items = stored === null ? undefined : restoreItems(stored.items);
  if (stored === null || items === undefined) {
    return <NotFoundPage />;
  }

  const test = { ...stored, items };
  const result = scoreTest(test.items, test.answers);
  const total = test.items.length;
  const percent = `${String(Math.round((result.score / total) * 100))} %`;
  const more = Math.min(reviewPage, result.wrong.length - reviewShown);
  return (
    <EqResultLayout
      header={
        <>
          <title>Výsledek testu · EvilQuiz</title>
          <EqPageHeader
            title="Výsledek cvičného testu"
            description={
              <>
                <EqDateTime at={test.submittedAt} /> · čas {clock(test.submittedAt - test.startedAt)}
                <EqVisible on="desktop"> z {clock(testDuration)}</EqVisible>
              </>
            }
          />
        </>
      }
      actions={
        <>
          <EqLinkButton variant="secondary" to="/kviz?rezim=chyby">
            Procvičit chyby v kvízu
          </EqLinkButton>
          <EqLinkButton to="/cvicny-test">Nový cvičný test</EqLinkButton>
        </>
      }
      score={
        <EqScoreCard
          tone={result.passed ? 'passed' : 'failed'}
          badge={`${result.passed ? 'Nad hranicí' : 'Pod hranicí'} ${String(passShare * 100)} %`}
          value={result.score}
          max={total}
          of={
            <>
              z {total}
              <EqVisible on="desktop"> bodů</EqVisible> · {percent}
            </>
          }
          markLabel={`hranice ${points(passMark(total))}`}
        >
          <EqVisible on="desktop">
            Podle metodiky postupuje dál jen ten, kdo má aspoň {passShare * 100} % ({points(passMark(total))}).
            Nezodpovězená otázka je za 0 bodů.
          </EqVisible>
          <EqVisible on="mobile">
            Hranice úspěchu je {passShare * 100} %, tedy {points(passMark(total))}.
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
                  meta={
                    <>
                      <EqChip short={category.short}>{category.name}</EqChip>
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
