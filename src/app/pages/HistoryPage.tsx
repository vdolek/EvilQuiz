import { useState } from 'react';
import { useSearchParams } from 'react-router';
import { EqDialog } from '@/components/eq/EqDialog';
import { EqButton } from '@/components/eq/EqButton';
import { EqCard } from '@/components/eq/EqCard';
import { EqFilterBar } from '@/components/eq/EqFilterBar';
import { EqHardToggle } from '@/components/eq/EqHardToggle';
import { EqHistoryDay } from '@/components/eq/EqHistoryDay';
import { EqHistoryRow } from '@/components/eq/EqHistoryRow';
import { EqHistoryTable } from '@/components/eq/EqHistoryTable';
import { EqIcon } from '@/components/eq/EqIcon';
import { EqLinkButton } from '@/components/eq/EqLinkButton';
import { EqPageHeader } from '@/components/eq/EqPageHeader';
import { EqSelect } from '@/components/eq/EqSelect';
import { EqSwitch } from '@/components/eq/EqSwitch';
import { EqVisible } from '@/components/eq/EqVisible';
import { categories, categoryById, questions, type Question } from '@/content/content';
import type { Answer } from '@/data/db';
import { deleteAnswers, useAnswers } from '@/data/answers';
import { useExcluded } from '@/data/exclusions';
import { markHard, useHard } from '@/data/hardQuestions';

const pageSize = 50;
const plural = new Intl.PluralRules('cs');
const numberFormat = new Intl.NumberFormat('cs');
const dayFormat = new Intl.DateTimeFormat('cs', { day: 'numeric', month: 'numeric', year: 'numeric' });
const questionById = new Map(questions.map((question) => [question.id, question]));
const modeNames = { quiz: 'Kvíz', test: 'Cvičný test' };
const modeParams = { kviz: 'quiz', test: 'test' } as const;

const categoryOptions = [
  { value: '', label: 'Všechny kategorie' },
  ...categories.map((category) => ({ value: category.id, label: category.name })),
];
const resultOptions = [
  { value: '', label: 'Správně i špatně' },
  { value: 'spravne', label: 'Jen správně' },
  { value: 'spatne', label: 'Jen špatně' },
];
const modeOptions = [
  { value: '', label: 'Kvíz i cvičný test' },
  { value: 'kviz', label: 'Jen kvíz' },
  { value: 'test', label: 'Jen cvičný test' },
];

export function HistoryPage() {
  const [params, setParams] = useSearchParams();
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [confirming, setConfirming] = useState(false);
  const [restoreExcluded, setRestoreExcluded] = useState(false);
  const [clearHard, setClearHard] = useState(false);
  const excluded = useExcluded();
  const hard = useHard();
  const answers = useAnswers();
  if (answers === undefined) {
    return null;
  }

  const first = answers.at(-1);
  if (first === undefined) {
    return (
      <>
        <EqPageHeader title="Historie" description="Zatím tu nejsou žádné odpovědi." />
        <EqCard>
          <p>Každá odpověď z kvízu a cvičného testu se tu uloží s datem a výsledkem, jen v tomto prohlížeči.</p>
          <div>
            <EqLinkButton to="/kviz">
              Spustit kvíz
              <EqIcon name="arrowRight" size="lg" />
            </EqLinkButton>
          </div>
        </EqCard>
      </>
    );
  }

  const category = categories.find((candidate) => candidate.id === params.get('kategorie'));
  const result = resultOptions.find((option) => option.value === params.get('vysledek'))?.value ?? '';
  const modeParam = params.get('rezim');
  const modeKey = modeParam === 'kviz' || modeParam === 'test' ? modeParam : undefined;
  const mode = modeKey === undefined ? undefined : modeParams[modeKey];
  const shown = Math.max(pageSize, Number(params.get('pocet')) || 0);

  const found = answers.flatMap((answer) => {
    const question = questionById.get(answer.questionId);
    return question !== undefined &&
      (category === undefined || question.category === category.id) &&
      (result !== 'spatne' || !answer.correct) &&
      (result !== 'spravne' || answer.correct) &&
      (mode === undefined || answer.mode === mode)
      ? [{ answer, question }]
      : [];
  });

  // Consecutive answers of one day form its group, labelled today and yesterday as such.
  const today = new Date();
  const yesterday = new Date(today);
  yesterday.setDate(today.getDate() - 1);
  const named = new Map([
    [dayFormat.format(today), 'Dnes'],
    [dayFormat.format(yesterday), 'Včera'],
  ]);
  const days: { label: string; rows: { answer: Answer; question: Question }[] }[] = [];
  for (const row of found.slice(0, shown)) {
    const day = dayFormat.format(row.answer.answeredAt);
    const name = named.get(day);
    const label = name === undefined ? day : `${name}, ${day}`;
    const last = days.at(-1);
    if (last?.label === label) {
      last.rows.push(row);
    } else {
      days.push({ label, rows: [row] });
    }
  }

  function change(name: string, value: string) {
    setParams(
      (current) => {
        const next = new URLSearchParams(current);
        if (value === '') {
          next.delete(name);
        } else {
          next.set(name, value);
        }
        next.delete('pocet');
        return next;
      },
      { replace: true, preventScrollReset: true },
    );
  }

  const active = [category !== undefined, result !== '', mode !== undefined].filter(Boolean).length;
  const count = numberFormat.format(answers.length);
  const form = plural.select(answers.length);
  const counted = `${count} ${form === 'one' ? 'odpověď' : form === 'few' ? 'odpovědi' : 'odpovědí'}`;
  const since = dayFormat.format(first.answeredAt);
  const removed =
    form === 'one'
      ? `Smaže se ${counted}`
      : form === 'few'
        ? `Smažou se všechny ${counted}`
        : `Smaže se všech ${counted}`;
  const excludedCount = excluded?.size ?? 0;
  const excludedForm = plural.select(excludedCount);
  const excludedText =
    excludedForm === 'one'
      ? `Vyřazena je ${String(excludedCount)} otázka.`
      : excludedForm === 'few'
        ? `Vyřazeny jsou ${String(excludedCount)} otázky.`
        : `Vyřazeno je ${String(excludedCount)} otázek.`;
  const hardCount = hard?.size ?? 0;
  const hardForm = plural.select(hardCount);
  const hardText =
    hardForm === 'one'
      ? `Jako těžká je označena ${String(hardCount)} otázka.`
      : hardForm === 'few'
        ? `Jako těžké jsou označeny ${String(hardCount)} otázky.`
        : `Jako těžké je označeno ${String(hardCount)} otázek.`;

  return (
    <>
      <EqPageHeader
        title="Historie"
        description={
          <>
            <EqVisible on="desktop">
              {counted} od {since}. Uložené jen v tomto prohlížeči.
            </EqVisible>
            <EqVisible on="mobile">
              {counted} od {since}, jen v tomto prohlížeči.
            </EqVisible>
          </>
        }
        action={
          <EqButton
            variant="dangerSecondary"
            size="compact"
            aria-label="Smazat historii"
            onClick={() => {
              setRestoreExcluded(false);
              setClearHard(false);
              setConfirming(true);
            }}
          >
            <EqIcon name="trash" size="compact" />
            <EqVisible on="desktop">Smazat historii</EqVisible>
            <EqVisible on="mobile">Smazat</EqVisible>
          </EqButton>
        }
      />
      <EqFilterBar
        id="filtry"
        open={filtersOpen}
        toggle={
          <EqButton
            variant="secondary"
            size="compact"
            aria-expanded={filtersOpen}
            aria-controls="filtry"
            onClick={() => {
              setFiltersOpen(!filtersOpen);
            }}
          >
            <EqIcon name="filter" size="compact" />
            {active === 0 ? 'Filtry' : `Filtry (${String(active)})`}
          </EqButton>
        }
      >
        <EqSelect
          variant="filter"
          label="Kategorie"
          value={category?.id ?? ''}
          options={categoryOptions}
          onChange={(value) => {
            change('kategorie', value);
          }}
        />
        <EqSelect
          variant="filter"
          label="Výsledek"
          value={result}
          options={resultOptions}
          onChange={(value) => {
            change('vysledek', value);
          }}
        />
        <EqSelect
          variant="filter"
          label="Režim"
          value={modeKey ?? ''}
          options={modeOptions}
          onChange={(value) => {
            change('rezim', value);
          }}
        />
      </EqFilterBar>
      {found.length === 0 ? (
        <EqCard>
          <p>Filtrům neodpovídá žádná odpověď.</p>
        </EqCard>
      ) : (
        <EqHistoryTable
          label="Odpovědi"
          more={
            found.length > shown && (
              <EqButton
                variant="secondary"
                onClick={() => {
                  setParams(
                    (current) => {
                      const next = new URLSearchParams(current);
                      next.set('pocet', String(shown + pageSize));
                      return next;
                    },
                    { replace: true, preventScrollReset: true },
                  );
                }}
              >
                Načíst starší
              </EqButton>
            )
          }
        >
          {days.map((day) => (
            <EqHistoryDay key={day.label} label={day.label}>
              {day.rows.map(({ answer, question }) => (
                <EqHistoryRow
                  key={answer.id}
                  at={answer.answeredAt}
                  to={`/otazky/${question.id}`}
                  question={question.text}
                  category={categoryById[question.category].short}
                  answer={question.options[answer.chosen] ?? ''}
                  correctAnswer={answer.correct ? undefined : question.options[question.correct]}
                  right={answer.correct}
                  mode={modeNames[answer.mode]}
                  mark={
                    hard !== undefined && (
                      <EqHardToggle
                        variant="icon"
                        hard={hard.has(question.id)}
                        onToggle={(marked) => {
                          void markHard(question.id, marked);
                        }}
                      />
                    )
                  }
                />
              ))}
            </EqHistoryDay>
          ))}
        </EqHistoryTable>
      )}
      <EqDialog
        title="Smazat celou historii?"
        open={confirming}
        tone="danger"
        onClose={() => {
          setConfirming(false);
        }}
        control={
          (excludedCount > 0 || hardCount > 0) && (
            <>
              {excludedCount > 0 && (
                <EqSwitch
                  label="Vrátit do testování i vyřazené otázky"
                  detail={excludedText}
                  checked={restoreExcluded}
                  onChange={setRestoreExcluded}
                />
              )}
              {hardCount > 0 && (
                <EqSwitch
                  label="Zrušit i označení těžkých otázek"
                  detail={hardText}
                  checked={clearHard}
                  onChange={setClearHard}
                />
              )}
            </>
          )
        }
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
              variant="danger"
              size="tall"
              onClick={() => {
                setConfirming(false);
                void deleteAnswers({ restoreExcluded, clearHard });
              }}
            >
              Smazat historii
            </EqButton>
          </>
        }
      >
        {removed}, výsledky cvičných testů i statistiky a začneš znovu od nuly. Otázky a komentáře zůstanou. Tuto akci
        nelze vrátit.
      </EqDialog>
    </>
  );
}
