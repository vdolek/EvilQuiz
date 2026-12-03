import { useEffect, useEffectEvent, useState } from 'react';
import { useSearchParams } from 'react-router';
import { EqActionBar } from '@/components/eq/EqActionBar';
import { EqButton } from '@/components/eq/EqButton';
import { EqCard } from '@/components/eq/EqCard';
import { EqChip } from '@/components/eq/EqChip';
import { EqChipRow } from '@/components/eq/EqChipRow';
import { EqChoice } from '@/components/eq/EqChoice';
import { EqChoiceList } from '@/components/eq/EqChoiceList';
import { EqCommentSection } from '@/components/eq/EqCommentSection';
import { EqDateTime } from '@/components/eq/EqDateTime';
import { EqDefinitionList } from '@/components/eq/EqDefinitionList';
import { EqDialog } from '@/components/eq/EqDialog';
import { EqFormFooter } from '@/components/eq/EqFormFooter';
import { EqHardToggle } from '@/components/eq/EqHardToggle';
import { EqHint } from '@/components/eq/EqHint';
import { EqIcon } from '@/components/eq/EqIcon';
import { EqKbd } from '@/components/eq/EqKbd';
import { EqMarkdown } from '@/components/eq/EqMarkdown';
import { EqMobileHeader } from '@/components/eq/EqMobileHeader';
import { EqNarrow } from '@/components/eq/EqNarrow';
import { EqNote } from '@/components/eq/EqNote';
import { EqPageHeader } from '@/components/eq/EqPageHeader';
import { EqPanel } from '@/components/eq/EqPanel';
import { EqPanelActions } from '@/components/eq/EqPanelActions';
import { EqQuestionText } from '@/components/eq/EqQuestionText';
import { EqScore } from '@/components/eq/EqScore';
import { EqSessionBar } from '@/components/eq/EqSessionBar';
import { EqSourceList } from '@/components/eq/EqSourceList';
import { EqTile } from '@/components/eq/EqTile';
import { EqTileGroup } from '@/components/eq/EqTileGroup';
import { EqVisible } from '@/components/eq/EqVisible';
import { categories, categoryById, comments, questions, type CategoryId, type Question } from '@/content/content';
import { addAnswers, useLastAnswers } from '@/data/answers';
import type { RunningQuiz } from '@/data/db';
import { excludeQuestion, useExcluded } from '@/data/exclusions';
import { markHard, useHard } from '@/data/hardQuestions';
import { deleteRunningQuiz, saveRunningQuiz, startRunningQuiz, useRunningQuiz } from '@/data/runningQuiz';
import { optionOrder, pickNext, returnAfter } from '@/practice/practice';
import { leftToFocus } from '@/practice/keys';

const questionById = new Map(questions.map((question) => [question.id, question]));
const commentById = new Map(comments.map((comment) => [comment.id, comment]));
const plural = new Intl.PluralRules('cs');

type Mode = 'all' | 'mistakes' | 'hard';

const modeNames = { all: 'Všechny otázky', mistakes: 'Jen chyby', hard: 'Jen těžké' };

interface Step {
  question: Question;
  order: number[];
  chosen?: number | undefined;
}

interface Quiz {
  categories: CategoryId[];
  mode: Mode;
  /** Questions shown so far, oldest first. */
  steps: Step[];
  /** The index of the step on screen; `steps.length` once the pool ran out. */
  position: number;
  /** The length of `steps` at which a question answered wrong comes back. */
  due: Map<string, number>;
  /** Questions excluded in this quiz, ahead of the stored exclusions that may still be loading. */
  excluded: Set<string>;
  exhausted: boolean;
  startedAt: number;
}

function toStored(quiz: Quiz): Omit<RunningQuiz, 'id'> {
  return {
    categories: quiz.categories,
    mode: quiz.mode,
    steps: quiz.steps.map((step) => ({ questionId: step.question.id, order: step.order, chosen: step.chosen })),
    position: quiz.position,
    due: [...quiz.due],
    excluded: [...quiz.excluded],
    exhausted: quiz.exhausted,
    startedAt: quiz.startedAt,
  };
}

/** The stored quiz with its questions, the steps of questions no longer in the content left out. */
function fromStored(stored: RunningQuiz): Quiz | undefined {
  const steps = stored.steps.flatMap((step) => {
    const question = questionById.get(step.questionId);
    return question === undefined ? [] : [{ question, order: step.order, chosen: step.chosen }];
  });
  if (steps.length === 0) {
    return undefined;
  }
  const exhausted = stored.exhausted && steps.at(-1)?.chosen !== undefined;
  return {
    categories: stored.categories,
    mode: stored.mode,
    steps,
    position: exhausted ? steps.length : Math.min(stored.position, steps.length - 1),
    due: new Map(stored.due),
    excluded: new Set(stored.excluded),
    exhausted,
    startedAt: stored.startedAt,
  };
}

/** The latest answer of this quiz to each question, true when right. */
function resultsOf(steps: Step[]) {
  const results = new Map<string, boolean>();
  for (const step of steps) {
    if (step.chosen !== undefined) {
      results.set(step.question.id, step.chosen === step.question.correct);
    }
  }
  return results;
}

export function QuizPage() {
  const [params] = useSearchParams();
  const [selected, setSelected] = useState<CategoryId[]>(() => categories.map((category) => category.id));
  const [mode, setMode] = useState<Mode>(() => (params.get('rezim') === 'chyby' ? 'mistakes' : 'all'));
  const [local, setLocal] = useState<Quiz>();
  // The start of a quiz ended here, ignored while its stored row is still being deleted.
  const [ended, setEnded] = useState<number>();
  const [confirming, setConfirming] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const stored = useRunningQuiz();
  const last = useLastAnswers();
  const excluded = useExcluded();
  const hard = useHard();

  // A quiz left running before a reload or a visit to another page goes on where it was.
  const quiz = local ?? (stored && stored.startedAt !== ended ? fromStored(stored) : undefined);

  const lastRight = (id: string, results?: Map<string, boolean>) => results?.get(id) ?? last?.get(id)?.correct;
  const included = (id: string, sessionExcluded?: Set<string>) => !excluded?.has(id) && !sessionExcluded?.has(id);
  const poolOf = (
    chosen: CategoryId[],
    chosenMode: Mode,
    results?: Map<string, boolean>,
    sessionExcluded?: Set<string>,
  ) =>
    questions
      .filter(
        (question) =>
          chosen.includes(question.category) &&
          included(question.id, sessionExcluded) &&
          (chosenMode === 'all' ||
            (chosenMode === 'mistakes' ? lastRight(question.id, results) === false : hard?.has(question.id) === true)),
      )
      .map((question) => question.id);

  function update(next: Quiz) {
    setLocal(next);
    void saveRunningQuiz(toStored(next));
  }

  // `next` showing its next question, or none where its pool is empty.
  function drawn(next: Quiz): Quiz {
    const results = resultsOf(next.steps);
    const pool = poolOf(next.categories, next.mode, results, next.excluded);
    const id = pickNext({
      pool,
      last: (candidate) => lastRight(candidate, results),
      shown: next.steps.map((step) => step.question.id),
      due: next.due,
      random: Math.random,
    });
    const question = id === undefined ? undefined : questionById.get(id);
    if (question === undefined) {
      return { ...next, position: next.steps.length, exhausted: true };
    }
    const due = new Map(next.due);
    due.delete(question.id);
    return {
      ...next,
      steps: [...next.steps, { question, order: optionOrder(question, Math.random) }],
      position: next.steps.length,
      due,
      exhausted: false,
    };
  }

  function advance(next: Quiz) {
    update(drawn(next));
  }

  function choose(quiz: Quiz, original: number) {
    const step = quiz.steps[quiz.position];
    if (step === undefined || quiz.position !== quiz.steps.length - 1 || step.chosen !== undefined) {
      return;
    }
    const correct = original === step.question.correct;
    void addAnswers([{ questionId: step.question.id, chosen: original, correct, mode: 'quiz' }]);
    const due = new Map(quiz.due);
    if (!correct && poolOf(quiz.categories, quiz.mode, resultsOf(quiz.steps), quiz.excluded).length > returnAfter) {
      due.set(step.question.id, quiz.steps.length + returnAfter - 1);
    }
    const steps = [...quiz.steps];
    steps[quiz.position] = { ...step, chosen: original };
    update({ ...quiz, steps, due });
  }

  // Forward from the last answered step draws a new question.
  function forward(quiz: Quiz) {
    if (quiz.position < quiz.steps.length - 1) {
      update({ ...quiz, position: quiz.position + 1 });
    } else if (quiz.steps[quiz.position]?.chosen !== undefined && !quiz.exhausted) {
      advance(quiz);
    }
  }

  function back(quiz: Quiz) {
    if (quiz.position > 0) {
      update({ ...quiz, position: quiz.position - 1 });
    }
  }

  function end(quiz: Quiz) {
    setEnded(quiz.startedAt);
    setLocal(undefined);
    setSettingsOpen(false);
    void deleteRunningQuiz();
  }

  const onKey = useEffectEvent((event: KeyboardEvent) => {
    if (quiz === undefined || confirming || settingsOpen || leftToFocus(event)) {
      return;
    }
    const step = quiz.steps[quiz.position];
    const option = step?.order[Number(event.key) - 1];
    if (step?.chosen === undefined && /^[1-4]$/.test(event.key) && option !== undefined) {
      choose(quiz, option);
    } else if (event.key === 'Enter' || event.key === 'ArrowRight') {
      if (step?.chosen !== undefined) {
        event.preventDefault();
        forward(quiz);
      }
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      back(quiz);
    } else if ((event.key === 't' || event.key === 'T') && step !== undefined && hard !== undefined) {
      void markHard(step.question.id, !hard.has(step.question.id));
    }
  });
  const running = quiz !== undefined;
  useEffect(() => {
    if (!running) {
      return;
    }
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
    };
  }, [running]);

  if (quiz === undefined) {
    if (stored === undefined) {
      return null;
    }
    const allSelected = selected.length === categories.length;
    const mistakes = last === undefined ? 0 : poolOf(selected, 'mistakes').length;
    const hardCount = poolOf(selected, 'hard').length;
    const all = questions.filter((question) => selected.includes(question.category) && included(question.id)).length;
    const pool = { all, mistakes, hard: hardCount }[mode];
    const hardForm = plural.select(hardCount);
    const hardDetail = `${String(hardCount)} ${
      hardForm === 'one' ? 'označená jako těžká' : hardForm === 'few' ? 'označené jako těžké' : 'označených jako těžké'
    }`;
    return (
      <EqNarrow>
        <EqPageHeader
          title="Kvíz"
          description={
            <>
              <EqVisible on="desktop">
                Otázky přicházejí náhodně a bez konce. Přednost mají nezodpovězené otázky a ty s chybnou poslední
                odpovědí.
              </EqVisible>
              <EqVisible on="mobile">Náhodné otázky bez konce. Přednost mají nezodpovězené a chybné.</EqVisible>
            </>
          }
        />
        <EqPanel form>
          <EqTileGroup
            label="Kategorie"
            actions={
              <>
                {!allSelected && (
                  <EqButton
                    variant="ghost"
                    onClick={() => {
                      setSelected(categories.map((category) => category.id));
                    }}
                  >
                    Vybrat vše
                  </EqButton>
                )}
                {selected.length > 0 && (
                  <EqButton
                    variant="ghost"
                    onClick={() => {
                      setSelected([]);
                    }}
                  >
                    Zrušit výběr
                  </EqButton>
                )}
              </>
            }
          >
            {categories.map((category) => (
              <EqTile
                key={category.id}
                type="checkbox"
                label={category.name}
                count={
                  questions.filter((question) => question.category === category.id && included(question.id)).length
                }
                checked={selected.includes(category.id)}
                onChange={(checked) => {
                  setSelected(
                    categories
                      .map((candidate) => candidate.id)
                      .filter((id) => (id === category.id ? checked : selected.includes(id))),
                  );
                }}
              />
            ))}
          </EqTileGroup>
          <EqTileGroup label="Otázky" triple>
            <EqTile
              type="radio"
              name="rezim"
              label="Všechny otázky"
              detail={`${String(all)} ve vybraných kategoriích`}
              checked={mode === 'all'}
              onChange={() => {
                setMode('all');
              }}
            />
            <EqTile
              type="radio"
              name="rezim"
              label="Jen chyby"
              detail={`${String(mistakes)} s chybnou poslední odpovědí`}
              checked={mode === 'mistakes'}
              onChange={() => {
                setMode('mistakes');
              }}
            />
            <EqTile
              type="radio"
              name="rezim"
              label="Jen těžké"
              detail={hardDetail}
              checked={mode === 'hard'}
              onChange={() => {
                setMode('hard');
              }}
            />
          </EqTileGroup>
          <EqFormFooter
            hint={
              <>
                Odpovídáš klávesami <EqKbd>1</EqKbd>–<EqKbd>4</EqKbd>, <EqKbd>Enter</EqKbd> pokračuje.
              </>
            }
          >
            <EqButton
              size="lg"
              disabled={last === undefined || excluded === undefined || hard === undefined || pool === 0}
              onClick={() => {
                const first = drawn({
                  categories: selected,
                  mode,
                  steps: [],
                  position: 0,
                  due: new Map(),
                  excluded: new Set(),
                  exhausted: false,
                  startedAt: Date.now(),
                });
                setLocal(first);
                void startRunningQuiz(toStored(first));
              }}
            >
              Spustit kvíz
              <EqIcon name="arrowRight" size="lg" />
            </EqButton>
          </EqFormFooter>
        </EqPanel>
      </EqNarrow>
    );
  }

  const count = quiz.categories.length;
  const chosenCategories = categories.filter((category) => quiz.categories.includes(category.id));
  const scope =
    count === categories.length
      ? 'všechny kategorie'
      : count === 1
        ? chosenCategories.map((category) => category.name).join('')
        : `${String(count)} ${plural.select(count) === 'few' ? 'kategorie' : 'kategorií'}`;
  const title = `Kvíz · ${scope}${quiz.mode === 'all' ? '' : ` · ${modeNames[quiz.mode].toLowerCase()}`}`;
  const answered = quiz.steps.filter((step) => step.chosen !== undefined);
  const right = answered.filter((step) => step.chosen === step.question.correct).length;
  const score = `${String(right)} z ${String(answered.length)} správně`;
  const browsing = quiz.position < quiz.steps.length - 1 || (quiz.exhausted && quiz.position < quiz.steps.length);
  const number = `${String(Math.min(quiz.position, quiz.steps.length - 1) + 1)}. otázka${browsing ? ' · prohlížíš historii' : ''}`;

  const head = (
    <>
      <EqMobileHeader
        title={browsing ? number : `Kvíz · ${number}`}
        detail={<EqScore size="sm">{score}</EqScore>}
        end={
          <>
            <EqButton
              variant="ghost"
              size="icon"
              aria-label="Nastavení kvízu"
              onClick={() => {
                setSettingsOpen(true);
              }}
            >
              <EqIcon name="sliders" size="xl" />
            </EqButton>
            <EqButton
              variant="ghost"
              onClick={() => {
                end(quiz);
              }}
            >
              Ukončit
            </EqButton>
          </>
        }
      />
      <EqSessionBar
        title={title}
        detail={number}
        end={
          <>
            <EqScore size="md">{score}</EqScore>
            <EqButton
              variant="secondary"
              onClick={() => {
                setSettingsOpen(true);
              }}
            >
              <EqIcon name="sliders" size="md" />
              Nastavení
            </EqButton>
            <EqButton
              variant="secondary"
              onClick={() => {
                end(quiz);
              }}
            >
              Ukončit kvíz
            </EqButton>
          </>
        }
      />
      <EqDialog
        title="Nastavení kvízu"
        open={settingsOpen}
        tone="settings"
        onClose={() => {
          setSettingsOpen(false);
        }}
        control={
          <EqDefinitionList
            items={[
              {
                label: 'Kategorie',
                value: (
                  <EqChipRow>
                    {chosenCategories.map((category) => (
                      <EqChip key={category.id}>{category.name}</EqChip>
                    ))}
                  </EqChipRow>
                ),
              },
              { label: 'Otázky', value: modeNames[quiz.mode] },
              { label: 'Spuštěno', value: <EqDateTime at={quiz.startedAt} /> },
            ]}
          />
        }
        actions={
          <EqButton
            variant="secondary"
            size="tall"
            onClick={() => {
              setSettingsOpen(false);
            }}
          >
            Zavřít
          </EqButton>
        }
      />
    </>
  );

  const step = quiz.steps[quiz.position];
  if (step === undefined) {
    return (
      <EqNarrow session>
        {head}
        <EqCard>
          <p>
            {quiz.mode === 'hard'
              ? 'Ve vybraných kategoriích už nezbývá žádná těžká otázka.'
              : 'Ve vybraných kategoriích už nezbývá žádná chyba.'}
          </p>
          <div>
            <EqButton
              onClick={() => {
                end(quiz);
              }}
            >
              Zpět na nastavení
            </EqButton>
          </div>
        </EqCard>
      </EqNarrow>
    );
  }

  const { question, order, chosen } = step;
  const isLast = quiz.position === quiz.steps.length - 1;
  const comment = commentById.get(question.id);
  const previous =
    quiz.position > 0 ? (
      <EqButton
        variant="secondary"
        size="lg"
        onClick={() => {
          back(quiz);
        }}
      >
        <EqIcon name="chevronLeft" size="md" />
        Předchozí
      </EqButton>
    ) : undefined;
  return (
    <EqNarrow session>
      {head}
      <EqPanel>
        <EqChipRow>
          <EqChip short={categoryById[question.category].short}>{categoryById[question.category].name}</EqChip>
          <EqChip>padla {question.occurrences.length}×</EqChip>
          {hard !== undefined && (
            <EqHardToggle
              variant="inline"
              shortcut="T"
              hard={hard.has(question.id)}
              onToggle={(marked) => {
                void markHard(question.id, marked);
              }}
            />
          )}
        </EqChipRow>
        <EqQuestionText size="quiz" focused>
          {question.text}
        </EqQuestionText>
        <EqChoiceList>
          {order.map((original, index) => (
            <EqChoice
              key={original}
              number={index + 1}
              onSelect={
                chosen === undefined
                  ? () => {
                      choose(quiz, original);
                    }
                  : undefined
              }
              result={
                chosen === undefined
                  ? undefined
                  : original === question.correct
                    ? 'right'
                    : original === chosen
                      ? 'wrong'
                      : 'other'
              }
              chosen={original === chosen}
            >
              {question.options[original] ?? ''}
            </EqChoice>
          ))}
        </EqChoiceList>
        {chosen !== undefined && comment?.warning !== undefined && (
          <EqNote title="Pozor">
            <EqMarkdown>{comment.warning}</EqMarkdown>
          </EqNote>
        )}
        {chosen !== undefined && comment !== undefined && (
          <EqCommentSection title="Komentář">
            <EqMarkdown>{comment.comment}</EqMarkdown>
            {comment.sources.length > 0 && <EqSourceList sources={comment.sources} />}
          </EqCommentSection>
        )}
        {chosen !== undefined && (
          <EqPanelActions>
            <EqButton
              variant="secondary"
              size="tall"
              disabled={excluded?.has(question.id) === true || quiz.excluded.has(question.id)}
              onClick={() => {
                setConfirming(true);
              }}
            >
              <EqIcon name="ban" size="md" />
              Vyřadit z testování
            </EqButton>
          </EqPanelActions>
        )}
      </EqPanel>
      {chosen === undefined ? (
        previous === undefined ? (
          <EqHint centered only="desktop">
            Odpověz klávesou <EqKbd>1</EqKbd>–<EqKbd>4</EqKbd> nebo kliknutím.
          </EqHint>
        ) : (
          <EqActionBar
            variant="next"
            back={previous}
            hint={
              <>
                Odpověz klávesou <EqKbd>1</EqKbd>–<EqKbd>4</EqKbd> nebo kliknutím.
              </>
            }
          />
        )
      ) : (
        <EqActionBar variant="next" back={previous}>
          {isLast ? (
            <EqButton
              size="lg"
              ref={(button) => {
                button?.focus({ preventScroll: true });
              }}
              onClick={() => {
                forward(quiz);
              }}
            >
              Další otázka
              <EqVisible on="desktop">
                <EqKbd onAccent>Enter</EqKbd>
              </EqVisible>
              <EqVisible on="mobile">
                <EqIcon name="arrowRight" size="lg" />
              </EqVisible>
            </EqButton>
          ) : (
            <EqButton
              size="lg"
              onClick={() => {
                forward(quiz);
              }}
            >
              Další
              <EqIcon name="chevronRight" size="md" />
            </EqButton>
          )}
        </EqActionBar>
      )}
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
                void excludeQuestion(question.id);
                const due = new Map(quiz.due);
                due.delete(question.id);
                const next = { ...quiz, due, excluded: new Set(quiz.excluded).add(question.id) };
                if (isLast) {
                  advance(next);
                } else {
                  update(next);
                }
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
    </EqNarrow>
  );
}
