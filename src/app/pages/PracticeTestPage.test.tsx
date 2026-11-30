import { act, fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { createMemoryRouter, RouterProvider } from 'react-router';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { questions } from '@/content/content';
import { db } from '@/data/db';
import { excludeQuestion } from '@/data/exclusions';
import { startRunningTest } from '@/data/runningTest';
import { drawTest, type TestItem } from '@/practice/practice';
import { routes } from '@/shell/routes';

function renderAt(path: string) {
  render(<RouterProvider router={createMemoryRouter(routes, { initialEntries: [path] })} />);
}

async function startTest() {
  renderAt('/cvicny-test');
  fireEvent.click(await main().findByRole('button', { name: 'Začít test' }));
  await main().findByRole('heading', { level: 1, name: first.text });
  // The stored test renders outside act; this runs the effects that start its clock and keys.
  await act(() => Promise.resolve());
}

const main = () => within(screen.getByRole('main'));
// The test page draws with Math.random fixed at 0.
const [one, two] = drawTest(() => 0, new Set()) as [TestItem, TestItem];
const first = one.question;
const second = two.question;
const key = (item: TestItem, option: number) => String(item.order.indexOf(option) + 1);

describe('PracticeTestPage', () => {
  beforeEach(() => {
    vi.spyOn(Math, 'random').mockReturnValue(0);
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  it('opens on the start screen without running the clock', async () => {
    renderAt('/cvicny-test');

    expect(await main().findByRole('heading', { level: 1, name: 'Cvičný test' })).toBeInTheDocument();
    expect(main().queryByRole('timer')).not.toBeInTheDocument();
  });

  it('starts a test of 60 questions with an hour', async () => {
    await startTest();

    expect(main().getByRole('heading', { level: 1, name: first.text })).toBeInTheDocument();
    expect(main().getAllByText('Otázka 1 z 60').length).toBeGreaterThan(0);
    expect(main().getByRole('timer')).toHaveTextContent('60:00');
  });

  it('moves between questions, keeps changed answers and scores them on submit', async () => {
    await startTest();

    fireEvent.keyDown(window, { key: key(one, (first.correct + 1) % 4) });
    fireEvent.keyDown(window, { key: key(one, first.correct) });
    fireEvent.keyDown(window, { key: 'Enter' });
    expect(main().getByRole('heading', { level: 1, name: second.text })).toHaveFocus();
    fireEvent.keyDown(window, { key: key(two, (second.correct + 1) % 4) });
    fireEvent.keyDown(window, { key: 'ArrowLeft' });
    expect(main().getByRole('heading', { level: 1, name: first.text })).toBeInTheDocument();
    expect(main().getByText('2 z 60')).toBeInTheDocument();
    expect(main().queryByRole('status')).not.toBeInTheDocument();

    fireEvent.click(main().getByRole('button', { name: 'Odevzdat test' }));
    fireEvent.click(
      within(screen.getByRole('dialog', { name: 'Odevzdat test?' })).getByRole('button', { name: 'Odevzdat' }),
    );

    expect(await screen.findByRole('heading', { level: 1, name: 'Výsledek cvičného testu' })).toBeInTheDocument();
    expect(screen.getByRole('region', { name: 'Výsledek' })).toHaveTextContent('Pod hranicí 80 %');
    expect(screen.getByRole('region', { name: 'Chybné odpovědi (59)' })).toHaveTextContent(
      `Tvoje: ${second.options[(second.correct + 1) % 4] ?? ''}`,
    );
    expect(within(screen.getByRole('region', { name: 'Podle kategorií' })).getAllByText('1 / 20')).toHaveLength(1);
    await waitFor(async () => {
      expect(await db.answers.toArray()).toMatchObject([
        { questionId: first.id, correct: true, mode: 'test' },
        { questionId: second.id, correct: false, mode: 'test' },
      ]);
    });
  });

  it('clears an answer chosen again', async () => {
    await startTest();

    fireEvent.keyDown(window, { key: '2' });
    expect(main().getByText('1 z 60')).toBeInTheDocument();
    fireEvent.keyDown(window, { key: '2' });

    expect(main().getByText('0 z 60')).toBeInTheDocument();
    expect(main().queryAllByRole('button', { pressed: true })).toHaveLength(0);
  });

  it('shortens the test to the questions left in testing', async () => {
    const [, , ...rest] = questions.filter((question) => question.category === 'LOG');
    await Promise.all(rest.map((question) => excludeQuestion(question.id)));
    renderAt('/cvicny-test');

    expect(await main().findByText('46 bodů')).toBeInTheDocument();
    expect(main().getByText('57').closest('li')).toHaveTextContent('57otázek');

    fireEvent.click(main().getByRole('button', { name: 'Začít test' }));

    expect(await screen.findByText('0 z 57')).toBeInTheDocument();
    expect(screen.getByText(/56–57 Logické myšlení$/)).toBeInTheDocument();
  });

  it('asks before submitting with unanswered questions', async () => {
    await startTest();
    fireEvent.keyDown(window, { key: '1' });

    fireEvent.click(main().getByRole('button', { name: 'Odevzdat test' }));
    const dialog = screen.getByRole('dialog', { name: 'Odevzdat test?' });
    expect(dialog).toHaveTextContent('59 z 60');
    fireEvent.click(within(dialog).getByRole('button', { name: 'Pokračovat v testu' }));

    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    expect(main().getByRole('heading', { level: 1, name: first.text })).toBeInTheDocument();
  });

  it('ignores answer keys while the question grid is open', async () => {
    await startTest();

    fireEvent.click(screen.getByRole('button', { name: /Všechny/ }));
    fireEvent.keyDown(window, { key: '1' });

    expect(main().getByText('0 z 60')).toBeInTheDocument();
  });

  it('submits without asking when every question is answered', async () => {
    await startTest();
    for (let index = 0; index < 60; index++) {
      fireEvent.keyDown(window, { key: '1' });
      fireEvent.keyDown(window, { key: 'Enter' });
    }

    fireEvent.click(main().getByRole('button', { name: 'Odevzdat test' }));

    expect(await screen.findByRole('heading', { level: 1, name: 'Výsledek cvičného testu' })).toBeInTheDocument();
  });

  it('submits when the hour runs out', async () => {
    vi.useFakeTimers({ toFake: ['Date', 'setInterval', 'clearInterval'] });
    await startTest();

    act(() => {
      vi.advanceTimersByTime(60 * 60 * 1000);
    });

    expect(await screen.findByRole('heading', { level: 1, name: 'Výsledek cvičného testu' })).toBeInTheDocument();
    expect(screen.getByText(/čas 60:00/)).toBeInTheDocument();
  });

  it('goes on with a test left running, its clock included', async () => {
    const items = drawTest(() => 0, new Set());
    await startRunningTest({
      items: items.map((item) => ({ questionId: item.question.id, order: item.order })),
      answers: [one.order[0]],
      current: 1,
      startedAt: Date.now() - 10 * 60 * 1000,
    });
    renderAt('/cvicny-test');

    expect(await main().findByRole('heading', { level: 1, name: second.text })).toBeInTheDocument();
    expect(main().getByText('1 z 60')).toBeInTheDocument();
    expect(main().getByRole('timer')).toHaveTextContent('50:00');
  });

  it('keeps the test running across leaving the page and forgets it on submit', async () => {
    await startTest();
    fireEvent.keyDown(window, { key: '1' });
    fireEvent.keyDown(window, { key: 'Enter' });
    await waitFor(async () => {
      expect(await db.runningTests.get('running')).toMatchObject({ current: 1, answers: [one.order[0]] });
    });

    fireEvent.click(main().getByRole('button', { name: 'Odevzdat test' }));
    fireEvent.click(
      within(screen.getByRole('dialog', { name: 'Odevzdat test?' })).getByRole('button', { name: 'Odevzdat' }),
    );

    await waitFor(async () => {
      expect(await db.runningTests.count()).toBe(0);
    });
  });

  it('leaves a test ended in another tab ended', async () => {
    await startTest();
    fireEvent.keyDown(window, { key: '1' });
    await waitFor(async () => {
      expect(await db.runningTests.get('running')).toMatchObject({ answers: [one.order[0]] });
    });

    await db.runningTests.delete('running');

    expect(await main().findByRole('button', { name: 'Začít test' })).toBeInTheDocument();
    fireEvent.keyDown(window, { key: '2' });
    expect(await db.runningTests.count()).toBe(0);
  });

  it('lists a submitted test on the start screen and opens its result again', async () => {
    await startTest();
    fireEvent.keyDown(window, { key: key(one, first.correct) });
    fireEvent.click(main().getByRole('button', { name: 'Odevzdat test' }));
    fireEvent.click(
      within(screen.getByRole('dialog', { name: 'Odevzdat test?' })).getByRole('button', { name: 'Odevzdat' }),
    );
    expect(await screen.findByRole('heading', { level: 1, name: 'Výsledek cvičného testu' })).toBeInTheDocument();

    fireEvent.click(screen.getByRole('link', { name: 'Nový cvičný test' }));

    const runs = await screen.findByRole('region', { name: 'Poslední testy' });
    expect(runs).toHaveTextContent('Nad hranicí 0 z 1 · nejlepší 1 bod');
    expect(main().getByRole('button', { name: 'Začít test' })).toBeInTheDocument();
    fireEvent.click(within(runs).getByRole('link', { name: /1 \/ 60/ }));

    expect(await screen.findByRole('region', { name: 'Výsledek' })).toHaveTextContent('Pod hranicí 80 %');
  });
});
