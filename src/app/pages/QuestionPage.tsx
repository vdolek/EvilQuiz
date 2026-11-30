import { useParams } from 'react-router';
import { EqAnswerRow } from '@/components/eq/EqAnswerRow';
import { EqCard } from '@/components/eq/EqCard';
import { EqCardTitle } from '@/components/eq/EqCardTitle';
import { EqChip } from '@/components/eq/EqChip';
import { EqChipRow } from '@/components/eq/EqChipRow';
import { EqColumns } from '@/components/eq/EqColumns';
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
import { NotFoundPage } from '@/pages/NotFoundPage';

const modeNames = { quiz: 'Kvíz', test: 'Cvičný test' };

export function QuestionPage() {
  const { id = '' } = useParams();
  const answers = useQuestionAnswers(id);
  const question = questions.find((candidate) => candidate.id === id);
  const comment = comments.find((candidate) => candidate.id === id);
  if (question === undefined || comment === undefined) {
    return <NotFoundPage />;
  }

  const right = answers?.filter((answer) => answer.correct).length ?? 0;
  // "ze" before the single digits read with a leading consonant cluster, as the canvas writes it.
  const of = answers !== undefined && [2, 3, 4, 6, 7].includes(answers.length) ? 'ze' : 'z';

  return (
    <EqColumns
      aside={
        <>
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
    </EqColumns>
  );
}
