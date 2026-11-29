import { useParams } from 'react-router';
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
import { categoryById, comments, questions, testDate } from '@/content/content';
import { NotFoundPage } from '@/pages/NotFoundPage';

export function QuestionPage() {
  const { id } = useParams();
  const question = questions.find((candidate) => candidate.id === id);
  const comment = comments.find((candidate) => candidate.id === id);
  if (question === undefined || comment === undefined) {
    return <NotFoundPage />;
  }

  return (
    <EqColumns
      aside={
        // "Moje odpovědi" comes with the answer history.
        <EqRowsCard title="Padla v testech">
          {question.occurrences
            .toSorted((a, b) => b.test.localeCompare(a.test))
            .map((occurrence) => (
              <EqRow key={occurrence.test} end={`ot. ${String(occurrence.number)}`}>
                {testDate(occurrence.test)}
              </EqRow>
            ))}
        </EqRowsCard>
      }
    >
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
