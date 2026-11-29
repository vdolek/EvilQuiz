import type { RouteObject } from 'react-router';
import { AppLayout } from '@/shell/AppLayout';
import { RouteErrorPage } from '@/shell/RouteErrorPage';
import { HistoryPage } from '@/pages/HistoryPage';
import { HomePage } from '@/pages/HomePage';
import { NotFoundPage } from '@/pages/NotFoundPage';
import { PracticeTestPage } from '@/pages/PracticeTestPage';
import { QuestionPage } from '@/pages/QuestionPage';
import { QuestionsPage } from '@/pages/QuestionsPage';
import { QuizPage } from '@/pages/QuizPage';

/** `back` puts a link to the page's parent into the layout: in the mobile header beside `title`, above the page on desktop. */
export interface RouteHandle {
  back?: { to: string; label: string; title: string };
}

export const routes: RouteObject[] = [
  {
    path: '/',
    Component: AppLayout,
    children: [
      {
        ErrorBoundary: RouteErrorPage,
        children: [
          { index: true, Component: HomePage },
          { path: 'otazky', Component: QuestionsPage },
          {
            path: 'otazky/:id',
            Component: QuestionPage,
            handle: { back: { to: '/otazky', label: 'Zpět na otázky', title: 'Otázka' } } satisfies RouteHandle,
          },
          { path: 'kviz', Component: QuizPage },
          { path: 'cvicny-test', Component: PracticeTestPage },
          { path: 'historie', Component: HistoryPage },
          { path: '*', Component: NotFoundPage },
        ],
      },
    ],
  },
];
