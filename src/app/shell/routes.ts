import type { RouteObject } from 'react-router';
import { AppLayout } from '@/shell/AppLayout';
import { RouteErrorPage } from '@/shell/RouteErrorPage';
import { HomePage } from '@/pages/HomePage';
import { NotFoundPage } from '@/pages/NotFoundPage';
import { QuestionsPage } from '@/pages/QuestionsPage';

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
          { path: '*', Component: NotFoundPage },
        ],
      },
    ],
  },
];
