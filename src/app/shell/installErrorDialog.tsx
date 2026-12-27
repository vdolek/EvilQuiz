// Imported before the app so that an error of its start shows too.
import { createRoot } from 'react-dom/client';
import { ErrorDialog } from '@/shell/ErrorDialog';
import { listenForUnexpectedErrors } from '@/shell/unexpectedError';

// A root of its own: it outlives a crash of the app, and its own failure unmounts only itself.
createRoot(document.body.appendChild(document.createElement('div'))).render(<ErrorDialog />);
listenForUnexpectedErrors();
