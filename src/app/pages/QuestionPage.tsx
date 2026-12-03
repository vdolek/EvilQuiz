import { useState } from 'react';
import { useParams } from 'react-router';
import { EqActionCard } from '@/components/eq/EqActionCard';
import { EqAnswerRow } from '@/components/eq/EqAnswerRow';
import { EqButton } from '@/components/eq/EqButton';
import { EqCard } from '@/components/eq/EqCard';
import { EqCardTitle } from '@/components/eq/EqCardTitle';
import { EqChip } from '@/components/eq/EqChip';
import { EqChipRow } from '@/components/eq/EqChipRow';
import { EqColumns } from '@/components/eq/EqColumns';
import { EqDialog } from '@/components/eq/EqDialog';
import { EqHardToggle } from '@/components/eq/EqHardToggle';
import { EqIcon } from '@/components/eq/EqIcon';
import { EqMarkdown } from '@/components/eq/EqMarkdown';
import { EqNote } from '@/components/eq/EqNote';
import { EqOption } from '@/components/eq/EqOption';
import { EqOptionList } from '@/components/eq/EqOptionList';
import { EqQuestionText } from '@/components/eq/EqQuestionText';
import { EqRow } from '@/components/eq/EqRow';
import { EqRowsCard } from '@/components/eq/EqRowsCard';
import { EqSourceList } from '@/components/eq/EqSourceList';
import { categoryById, comments, questions, testName } from '@/content/content';
import { useQuestionAnswers } from '@/data/answers';
import { excludeQuestion, restoreQuestion, useExcluded } from '@/data/exclusions';
import { markHard, useHard } from '@/data/hardQuestions';
import { NotFoundPage } from '@/pages/NotFoundPage';

const modeNames = { quiz: 'Kvíz', test: 'Cvičný test' };

export function QuestionPage() {
  const { id = '' } = useParams();
  const answers = useQuestionAnswers(id);
  const excluded = useExcluded();
  const hard = useHard();
  const [confirming, setConfirming] = useState(false);
  const question = questions.find((candidate) => candidate.id === id);
  const comment = comments.find((candidate) => candidate.id === id);
  if (question === undefined || comment === undefined) {
    return <NotFoundPage />;
  }

  const right = answers?.filter((answer) => answer.correct).length ?? 0;
  // "ze" before the single digits read with a leading consonant cluster, as the canvas writes it.
  const of = answers !== undefined && [2, 3, 4, 6, 7].includes(answers.length) ? 'ze' : 'z';

  const isExcluded = excluded?.has(id) === true;
  const isHard = hard?.has(id) === true;
  return (
    <EqColumns
      aside={
        <>
          {hard !== undefined && (
            <EqActionCard
              title="Obtížnost"
              action={
                <EqHardToggle
                  variant="block"
                  hard={isHard}
                  onToggle={(marked) => {
                    void markHard(id, marked);
                  }}
                />
              }
            >
              Těžké otázky procvičíš v kvízu volbou Jen těžké.
            </EqActionCard>
          )}
          {excluded !== undefined &&
            (isExcluded ? (
              <EqActionCard
                title="Testování"
                action={
                  <EqButton
                    variant="secondary"
                    size="tall"
                    onClick={() => {
                      void restoreQuestion(id);
                    }}
                  >
                    <EqIcon name="undo" size="md" />
                    Vrátit do testování
                  </EqButton>
                }
              >
                <strong>Otázka je vyřazená.</strong> V kvízu ani v cvičném testu se neobjeví a nezapočítává se do
                statistik.
              </EqActionCard>
            ) : (
              <EqActionCard
                title="Testování"
                action={
                  <EqButton
                    variant="secondary"
                    size="tall"
                    onClick={() => {
                      setConfirming(true);
                    }}
                  >
                    <EqIcon name="ban" size="md" />
                    Vyřadit z testování
                  </EqButton>
                }
              >
                Otázka se objevuje v kvízu i v cvičném testu.
              </EqActionCard>
            ))}
          {answers !== undefined && answers.length > 0 && (
            <EqRowsCard title="Moje odpovědi" detail={`${String(right)} ${of} ${String(answers.length)} správně`}>
              {answers.map((answer) => (
                <EqAnswerRow key={answer.id} at={answer.answeredAt} right={answer.correct}>
                  {`${modeNames[answer.mode]} · „${question.options[answer.chosen] ?? ''}“`}
                </EqAnswerRow>
              ))}
            </EqRowsCard>
          )}
          <EqRowsCard title="Padla v testech">
            {question.occurrences
              .toSorted((a, b) => b.test.localeCompare(a.test))
              .map((occurrence) => (
                <EqRow key={occurrence.test} end={`ot. ${String(occurrence.number)}`}>
                  {testName(occurrence.test)}
                </EqRow>
              ))}
          </EqRowsCard>
        </>
      }
    >
      <title>Otázka · EvilQuiz</title>
      <EqCard variant="question">
        <EqChipRow>
          <EqChip>{categoryById[question.category].name}</EqChip>
          <EqChip>padla {question.occurrences.length}×</EqChip>
          {comment.warning !== undefined && <EqChip tone="warning">Pozor</EqChip>}
          {isHard && <EqChip tone="hard">Těžká</EqChip>}
          {isExcluded && <EqChip tone="excluded">Vyřazená</EqChip>}
        </EqChipRow>
        <EqQuestionText>{question.text}</EqQuestionText>
        <EqOptionList>
          {question.options.map((option, index) => (
            <EqOption key={option} number={index + 1} correct={index === question.correct}>
              {option}
            </EqOption>
          ))}
        </EqOptionList>
        {comment.warning !== undefined && (
          <EqNote title="Pozor">
            <EqMarkdown>{comment.warning}</EqMarkdown>
          </EqNote>
        )}
      </EqCard>
      <EqCard variant="comment">
        <EqCardTitle icon="book">Komentář</EqCardTitle>
        <EqMarkdown>{comment.comment}</EqMarkdown>
        {comment.sources.length > 0 && <EqSourceList title="Zdroje" sources={comment.sources} />}
      </EqCard>
      <EqDialog
        title="Vyřadit otázku z testování?"
        open={confirming}
        tone="exclude"
        onClose={() => {
          setConfirming(false);
        }}
        actions={
          <>
            <EqButton
              variant="secondary"
              size="tall"
              onClick={() => {
                setConfirming(false);
              }}
            >
              Zrušit
            </EqButton>
            <EqButton
              size="tall"
              onClick={() => {
                setConfirming(false);
                void excludeQuestion(id);
              }}
            >
              Vyřadit
            </EqButton>
          </>
        }
      >
        Otázka se už neobjeví v kvízu ani v cvičném testu a nezapočítá se do statistik. Tvoje odpovědi na ni zůstanou v
        historii. Vrátit ji můžeš v detailu otázky.
      </EqDialog>
    </EqColumns>
  );
}
