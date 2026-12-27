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
import { QuizResultPage } from '@/pages/QuizResultPage';
import { TestResultPage } from '@/pages/TestResultPage';

/**
 * `title` names the page in the document title; a page that may turn out not found renders its own. `back` puts a link to the page's parent into the
 * layout: in the mobile header beside its `title`, above the page on desktop.
 */
export interface RouteHandle {
  title?: string;
  back?: { to: string; label: string; title: string };
}

export const routes: RouteObject[] = [
  {
    path: '/',
    Component: AppLayout,
    ErrorBoundary: RouteErrorPage,
    children: [
      {
        ErrorBoundary: RouteErrorPage,
        children: [
          { index: true, Component: HomePage },
          { path: 'otazky', Component: QuestionsPage, handle: { title: 'Otázky' } satisfies RouteHandle },
          {
            path: 'otazky/:id',
            Component: QuestionPage,
            handle: { back: { to: '/otazky', label: 'Zpět na otázky', title: 'Otázka' } } satisfies RouteHandle,
          },
          { path: 'kviz', Component: QuizPage, handle: { title: 'Kvíz' } satisfies RouteHandle },
          {
            path: 'kviz/:id',
            Component: QuizResultPage,
            handle: { back: { to: '/kviz', label: 'Zpět na kvíz', title: 'Výsledek kvízu' } } satisfies RouteHandle,
          },
          { path: 'cvicny-test', Component: PracticeTestPage, handle: { title: 'Cvičný test' } satisfies RouteHandle },
          {
            path: 'cvicny-test/:id',
            Component: TestResultPage,
            handle: {
              back: { to: '/cvicny-test', label: 'Zpět na cvičný test', title: 'Výsledek testu' },
            } satisfies RouteHandle,
          },
          { path: 'historie', Component: HistoryPage, handle: { title: 'Historie' } satisfies RouteHandle },
          { path: '*', Component: NotFoundPage },
        ],
      },
    ],
  },
];
