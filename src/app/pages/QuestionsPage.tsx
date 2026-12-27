import { useState } from 'react';
import { useSearchParams } from 'react-router';
import { EqButton } from '@/components/eq/EqButton';
import { EqCheckbox } from '@/components/eq/EqCheckbox';
import { EqChip } from '@/components/eq/EqChip';
import { EqChipRow } from '@/components/eq/EqChipRow';
import { EqFieldset } from '@/components/eq/EqFieldset';
import { EqFilterChip } from '@/components/eq/EqFilterChip';
import { EqFilterLayout } from '@/components/eq/EqFilterLayout';
import { EqHighlight } from '@/components/eq/EqHighlight';
import { EqIcon } from '@/components/eq/EqIcon';
import { EqList } from '@/components/eq/EqList';
import { EqListItem } from '@/components/eq/EqListItem';
import { EqPageHeader } from '@/components/eq/EqPageHeader';
import { EqSearchField } from '@/components/eq/EqSearchField';
import { EqSelect } from '@/components/eq/EqSelect';
import { EqStatus } from '@/components/eq/EqStatus';
import { categories, categoryById, comments, questions, testName, tests } from '@/content/content';
import { fold } from '@/content/search';
import { useLastAnswers } from '@/data/answers';
import { useExcluded } from '@/data/exclusions';
import { useHard } from '@/data/hardQuestions';

const pageSize = 50;
const plural = new Intl.PluralRules('cs');

const warned = new Set(comments.filter((comment) => comment.warning !== undefined).map((comment) => comment.id));
const entries = questions
  .map((question) => ({
    question,
    text: fold(question.text),
    options: question.options.map(fold),
    warned: warned.has(question.id),
  }))
  .sort((a, b) => b.question.occurrences.length - a.question.occurrences.length);
const categoryCounts = new Map(
  categories.map((category) => [category.id, questions.filter((question) => question.category === category.id).length]),
);
const states = [
  { value: 'nezodpovezene', label: 'Nezodpovězené', result: 'none' },
  { value: 'spravne', label: 'Naposledy správně', result: 'right' },
  { value: 'spatne', label: 'Naposledy špatně', result: 'wrong' },
] as const;
const testings = [
  { value: 'v-testovani', label: 'Jen v testování', excluded: false },
  { value: 'vyrazene', label: 'Jen vyřazené', excluded: true },
] as const;
const testOptions = [
  { value: '', label: 'Všechny testy' },
  ...tests.toSorted((a, b) => b.id.localeCompare(a.id)).map((test) => ({ value: test.id, label: testName(test.id) })),
];

export function QuestionsPage() {
  const [params, setParams] = useSearchParams();
  const [filtersOpen, setFiltersOpen] = useState(false);
  const last = useLastAnswers();
  const excluded = useExcluded();
  const hard = useHard();

  const query = params.get('q') ?? '';
  const words = fold(query)
    .split(/\s+/)
    .filter((word) => word !== '');
  const selected = categories.filter((category) => params.getAll('kategorie').includes(category.id));
  const test = tests.find((candidate) => candidate.id === params.get('test'));
  const state = states.find((candidate) => candidate.value === params.get('stav'));
  const testing = testings.find((candidate) => candidate.value === params.get('testovani'));
  const hardOnly = params.has('tezke');
  const warnedOnly = params.has('pozor');
  const shown = Math.max(pageSize, Number(params.get('pocet')) || 0);

  const resultOf = (id: string) => {
    const correct = last?.get(id)?.correct;
    return correct === undefined ? 'none' : correct ? 'right' : 'wrong';
  };
  const found = entries.filter(
    (entry) =>
      (state === undefined || resultOf(entry.question.id) === state.result) &&
      (testing === undefined || (excluded?.has(entry.question.id) === true) === testing.excluded) &&
      (selected.length === 0 || selected.some((category) => category.id === entry.question.category)) &&
      (test === undefined || entry.question.occurrences.some((occurrence) => occurrence.test === test.id)) &&
      (!hardOnly || hard?.has(entry.question.id) === true) &&
      (!warnedOnly || entry.warned) &&
      words.every((word) => entry.text.includes(word) || entry.options.some((option) => option.includes(word))),
  );

  // A changed search or filter starts the list from its first page.
  function change(edit: (next: URLSearchParams) => void) {
    setParams(
      (current) => {
        const next = new URLSearchParams(current);
        edit(next);
        next.delete('pocet');
        return next;
      },
      { replace: true, preventScrollReset: true },
    );
  }

  const active = [
    ...selected.map((category) => ({
      label: category.name,
      remove: (next: URLSearchParams) => {
        next.delete('kategorie', category.id);
      },
    })),
    ...(test === undefined
      ? []
      : [
          {
            label: testName(test.id),
            remove: (next: URLSearchParams) => {
              next.delete('test');
            },
          },
        ]),
    ...(state === undefined
      ? []
      : [
          {
            label: state.label,
            remove: (next: URLSearchParams) => {
              next.delete('stav');
            },
          },
        ]),
    ...(testing === undefined
      ? []
      : [
          {
            label: testing.label,
            remove: (next: URLSearchParams) => {
              next.delete('testovani');
            },
          },
        ]),
    ...(hardOnly
      ? [
          {
            label: 'Jen těžké',
            remove: (next: URLSearchParams) => {
              next.delete('tezke');
            },
          },
        ]
      : []),
    ...(warnedOnly
      ? [
          {
            label: 'Jen s upozorněním Pozor',
            remove: (next: URLSearchParams) => {
              next.delete('pozor');
            },
          },
        ]
      : []),
  ];

  // Only the count waits, as a non-breaking space that keeps its line: the scroll restoration needs the list at once.
  const loading =
    (state !== undefined && last === undefined) ||
    (testing !== undefined && excluded === undefined) ||
    (hardOnly && hard === undefined);
  const foundForm = plural.select(found.length);
  const summary = loading
    ? '\u00a0'
    : foundForm === 'one'
      ? `Nalezena ${String(found.length)} otázka`
      : foundForm === 'few'
        ? `Nalezeny ${String(found.length)} otázky`
        : `Nalezeno ${String(found.length)} otázek`;
  const more = Math.min(pageSize, found.length - shown);

  return (
    <>
      <EqPageHeader
        title="Otázky"
        description={`${String(questions.length)} otázek z ${String(tests.length)} testů. Otázka, která padla vícekrát, je tu jednou.`}
        descriptionOnDesktopOnly
      />
      <EqFilterLayout
        search={
          <EqSearchField
            label="Hledat v otázkách a odpovědích"
            value={query}
            onChange={(value) => {
              change((next) => {
                if (value === '') {
                  next.delete('q');
                } else {
                  next.set('q', value);
                }
              });
            }}
          />
        }
        toolbar={
          <>
            <EqButton
              variant="secondary"
              size="sm"
              aria-expanded={filtersOpen}
              aria-controls="filtry"
              onClick={() => {
                setFiltersOpen(!filtersOpen);
              }}
            >
              <EqIcon name="filter" size="sm" />
              {active.length === 0 ? 'Filtry' : `Filtry (${String(active.length)})`}
            </EqButton>
            {active.map((filter) => (
              <EqFilterChip
                key={filter.label}
                label={filter.label}
                onRemove={() => {
                  change(filter.remove);
                }}
              />
            ))}
          </>
        }
        filtersId="filtry"
        filtersOpen={filtersOpen}
        filters={
          <>
            <EqFieldset legend="Kategorie">
              {categories.map((category) => (
                <EqCheckbox
                  key={category.id}
                  label={category.name}
                  count={categoryCounts.get(category.id) ?? 0}
                  checked={selected.includes(category)}
                  onChange={(checked) => {
                    change((next) => {
                      if (checked) {
                        next.append('kategorie', category.id);
                      } else {
                        next.delete('kategorie', category.id);
                      }
                    });
                  }}
                />
              ))}
            </EqFieldset>
            <EqSelect
              label="Test"
              value={test?.id ?? ''}
              options={testOptions}
              onChange={(value) => {
                change((next) => {
                  if (value === '') {
                    next.delete('test');
                  } else {
                    next.set('test', value);
                  }
                });
              }}
            />
            <EqFieldset legend="Můj stav">
              {[{ value: '', label: 'Vše' }, ...states].map((option) => (
                <EqCheckbox
                  key={option.value}
                  type="radio"
                  name="stav"
                  label={option.label}
                  checked={(state?.value ?? '') === option.value}
                  onChange={() => {
                    change((next) => {
                      if (option.value === '') {
                        next.delete('stav');
                      } else {
                        next.set('stav', option.value);
                      }
                    });
                  }}
                />
              ))}
            </EqFieldset>
            <EqFieldset legend="Testování">
              {[{ value: '', label: 'Všechny' }, ...testings].map((option) => (
                <EqCheckbox
                  key={option.value}
                  type="radio"
                  name="testovani"
                  label={option.label}
                  count={option.value === 'vyrazene' ? (excluded?.size ?? 0) : undefined}
                  checked={(testing?.value ?? '') === option.value}
                  onChange={() => {
                    change((next) => {
                      if (option.value === '') {
                        next.delete('testovani');
                      } else {
                        next.set('testovani', option.value);
                      }
                    });
                  }}
                />
              ))}
            </EqFieldset>
            <EqFieldset legend="Obtížnost">
              {[
                { value: false, label: 'Všechny' },
                { value: true, label: 'Jen těžké' },
              ].map((option) => (
                <EqCheckbox
                  key={option.label}
                  type="radio"
                  name="tezke"
                  label={option.label}
                  count={option.value ? (hard?.size ?? 0) : undefined}
                  checked={hardOnly === option.value}
                  onChange={() => {
                    change((next) => {
                      if (option.value) {
                        next.set('tezke', '1');
                      } else {
                        next.delete('tezke');
                      }
                    });
                  }}
                />
              ))}
            </EqFieldset>
            <EqCheckbox
              label="Jen s upozorněním Pozor"
              checked={warnedOnly}
              separated
              onChange={(checked) => {
                change((next) => {
                  if (checked) {
                    next.set('pozor', '1');
                  } else {
                    next.delete('pozor');
                  }
                });
              }}
            />
            <EqButton
              variant="secondary"
              disabled={active.length === 0}
              onClick={() => {
                change((next) => {
                  for (const filter of active) {
                    filter.remove(next);
                  }
                });
              }}
            >
              Zrušit filtry
            </EqButton>
          </>
        }
        summary={summary}
        hint="Hledá se v otázkách a odpovědích, bez ohledu na diakritiku."
        more={
          more > 0 && (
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
              {plural.select(more) === 'other' ? `Zobrazit dalších ${String(more)}` : `Zobrazit další ${String(more)}`}
            </EqButton>
          )
        }
      >
        {found.length > 0 && (
          <EqList>
            {found.slice(0, shown).map(({ question, text, options, warned }) => {
              const category = categoryById[question.category];
              // Where the text lacks a searched word, the first option holding one shows why the question matched.
              const option = words.every((word) => text.includes(word))
                ? -1
                : options.findIndex((candidate) => words.some((word) => candidate.includes(word)));
              return (
                <EqListItem
                  key={question.id}
                  to={`/otazky/${question.id}`}
                  state={{ back: true }}
                  status={<EqStatus result={resultOf(question.id)} />}
                  meta={
                    <EqChipRow>
                      <EqChip short={category.short}>{category.name}</EqChip>
                      <EqChip>padla {question.occurrences.length}×</EqChip>
                      {warned && <EqChip tone="warning">Pozor</EqChip>}
                      {hard?.has(question.id) === true && <EqChip tone="hard">Těžká</EqChip>}
                      {excluded?.has(question.id) === true && <EqChip tone="excluded">Vyřazená</EqChip>}
                    </EqChipRow>
                  }
                  detail={
                    option === -1 ? undefined : (
                      <>
                        Odpověď: „<EqHighlight text={question.options[option] ?? ''} words={words} />“
                      </>
                    )
                  }
                >
                  <EqHighlight text={question.text} words={words} />
                </EqListItem>
              );
            })}
          </EqList>
        )}
      </EqFilterLayout>
    </>
  );
}
