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
import { EqDialog } from '@/components/eq/EqDialog';
import { EqFormFooter } from '@/components/eq/EqFormFooter';
import { EqHint } from '@/components/eq/EqHint';
import { EqIcon } from '@/components/eq/EqIcon';
import { EqKbd } from '@/components/eq/EqKbd';
import { EqMarkdown } from '@/components/eq/EqMarkdown';
import { EqMobileHeader } from '@/components/eq/EqMobileHeader';
import { EqNarrow } from '@/components/eq/EqNarrow';
import { EqNote } from '@/components/eq/EqNote';
import { EqPageHeader } from '@/components/eq/EqPageHeader';
import { EqPanel } from '@/components/eq/EqPanel';
import { EqQuestionText } from '@/components/eq/EqQuestionText';
import { EqScore } from '@/components/eq/EqScore';
import { EqSessionBar } from '@/components/eq/EqSessionBar';
import { EqSourceList } from '@/components/eq/EqSourceList';
import { EqTile } from '@/components/eq/EqTile';
import { EqTileGroup } from '@/components/eq/EqTileGroup';
import { EqVisible } from '@/components/eq/EqVisible';
import { categories, categoryById, comments, questions, type CategoryId, type Question } from '@/content/content';
import { addAnswers, useLastAnswers } from '@/data/answers';
import { excludeQuestion, useExcluded } from '@/data/exclusions';
import { optionOrder, pickNext, returnAfter } from '@/practice/practice';
import { leftToFocus } from '@/practice/keys';

const questionById = new Map(questions.map((question) => [question.id, question]));
const commentById = new Map(comments.map((comment) => [comment.id, comment]));
const plural = new Intl.PluralRules('cs');

type Mode = 'all' | 'mistakes';

interface Session {
  categories: CategoryId[];
  mode: Mode;
  /** Questions shown so far, oldest first. */
  shown: string[];
  /** The length of `shown` at which a question answered wrong comes back. */
  due: Map<string, number>;
  /** Answers of this session, ahead of the stored ones that may still be loading. */
  results: Map<string, boolean>;
  /** Questions excluded in this session, ahead of the stored exclusions that may still be loading. */
  excluded: Set<string>;
  right: number;
  current: { question: Question; order: number[]; chosen?: number } | undefined;
}

export function QuizPage() {
  const [params] = useSearchParams();
  const [selected, setSelected] = useState<CategoryId[]>(() => categories.map((category) => category.id));
  const [mode, setMode] = useState<Mode>(() => (params.get('rezim') === 'chyby' ? 'mistakes' : 'all'));
  const [session, setSession] = useState<Session>();
  const [confirming, setConfirming] = useState(false);
  const last = useLastAnswers();
  const excluded = useExcluded();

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
          (chosenMode === 'all' || lastRight(question.id, results) === false),
      )
      .map((question) => question.id);

  // Shows the next question of `next`, or none where its pool is empty.
  function advance(next: Session) {
    const pool = poolOf(next.categories, next.mode, next.results, next.excluded);
    const id = pickNext({
      pool,
      last: (candidate) => lastRight(candidate, next.results),
      shown: next.shown,
      due: next.due,
      random: Math.random,
    });
    const question = id === undefined ? undefined : questionById.get(id);
    if (question === undefined) {
      setSession({ ...next, current: undefined });
      return;
    }
    const due = new Map(next.due);
    due.delete(question.id);
    setSession({
      ...next,
      shown: [...next.shown, question.id],
      due,
      current: { question, order: optionOrder(question, Math.random) },
    });
  }

  function choose(original: number) {
    const current = session?.current;
    if (session === undefined || current === undefined || current.chosen !== undefined) {
      return;
    }
    const correct = original === current.question.correct;
    void addAnswers([{ questionId: current.question.id, chosen: original, correct, mode: 'quiz' }]);
    const due = new Map(session.due);
    if (!correct && poolOf(session.categories, session.mode, session.results, session.excluded).length > returnAfter) {
      due.set(current.question.id, session.shown.length + returnAfter - 1);
    }
    setSession({
      ...session,
      due,
      results: new Map(session.results).set(current.question.id, correct),
      right: session.right + (correct ? 1 : 0),
      current: { ...current, chosen: original },
    });
  }

  const onKey = useEffectEvent((event: KeyboardEvent) => {
    const current = session?.current;
    if (session === undefined || current === undefined || confirming || leftToFocus(event)) {
      return;
    }
    const option = current.order[Number(event.key) - 1];
    if (current.chosen === undefined && /^[1-4]$/.test(event.key) && option !== undefined) {
      choose(option);
    } else if (current.chosen !== undefined && event.key === 'Enter') {
      event.preventDefault();
      advance(session);
    }
  });
  const running = session !== undefined;
  useEffect(() => {
    if (!running) {
      return;
    }
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
    };
  }, [running]);

  if (session === undefined) {
    const allSelected = selected.length === categories.length;
    const mistakes = last === undefined ? 0 : poolOf(selected, 'mistakes').length;
    const all = questions.filter((question) => selected.includes(question.category) && included(question.id)).length;
    const pool = mode === 'all' ? all : mistakes;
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
          <EqTileGroup label="Otázky">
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
              disabled={last === undefined || excluded === undefined || pool === 0}
              onClick={() => {
                advance({
                  categories: selected,
                  mode,
                  shown: [],
                  due: new Map(),
                  results: new Map(),
                  excluded: new Set(),
                  right: 0,
                  current: undefined,
                });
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

  const end = () => {
    setSession(undefined);
  };
  const count = session.categories.length;
  const scope =
    count === categories.length
      ? 'všechny kategorie'
      : count === 1
        ? categories
            .filter((category) => session.categories.includes(category.id))
            .map((category) => category.name)
            .join('')
        : `${String(count)} ${plural.select(count) === 'few' ? 'kategorie' : 'kategorií'}`;
  const title = `Kvíz · ${scope}${session.mode === 'mistakes' ? ' · jen chyby' : ''}`;
  const current = session.current;
  const answered = session.shown.length - (current !== undefined && current.chosen === undefined ? 1 : 0);
  const score = `${String(session.right)} z ${String(answered)} správně`;
  const number = `${String(session.shown.length)}. otázka`;

  const head = (
    <>
      <EqMobileHeader
        title={`Kvíz · ${number}`}
        detail={<EqScore size="sm">{score}</EqScore>}
        end={
          <EqButton variant="ghost" onClick={end}>
            Ukončit
          </EqButton>
        }
      />
      <EqSessionBar
        title={title}
        detail={number}
        end={
          <>
            <EqScore size="md">{score}</EqScore>
            <EqButton variant="secondary" onClick={end}>
              Ukončit kvíz
            </EqButton>
          </>
        }
      />
    </>
  );

  if (current === undefined) {
    return (
      <EqNarrow session>
        {head}
        <EqCard>
          <p>Ve vybraných kategoriích už nezbývá žádná chyba.</p>
          <div>
            <EqButton onClick={end}>Zpět na nastavení</EqButton>
          </div>
        </EqCard>
      </EqNarrow>
    );
  }

  const { question, order, chosen } = current;
  const comment = commentById.get(question.id);
  return (
    <EqNarrow session>
      {head}
      <EqPanel>
        <EqChipRow>
          <EqChip short={categoryById[question.category].short}>{categoryById[question.category].name}</EqChip>
          <EqChip>padla {question.occurrences.length}×</EqChip>
        </EqChipRow>
        <EqQuestionText size="quiz" focused>
          {question.text}
        </EqQuestionText>
        <EqChoiceList revealed={chosen !== undefined}>
          {order.map((original, index) => (
            <EqChoice
              key={original}
              number={index + 1}
              onSelect={
                chosen === undefined
                  ? () => {
                      choose(original);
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
      </EqPanel>
      {chosen === undefined ? (
        <EqHint centered only="desktop">
          Odpověz klávesou <EqKbd>1</EqKbd>–<EqKbd>4</EqKbd> nebo kliknutím.
        </EqHint>
      ) : (
        <EqActionBar
          variant="next"
          start={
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
          <EqButton
            size="lg"
            ref={(button) => {
              button?.focus({ preventScroll: true });
            }}
            onClick={() => {
              advance(session);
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
                const due = new Map(session.due);
                due.delete(question.id);
                advance({ ...session, due, excluded: new Set(session.excluded).add(question.id) });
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
