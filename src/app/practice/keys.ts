/**
 * Whether a shortcut key belongs to the focused element: any key in a text field or while a dialog is open, Enter on a
 * link or button.
 */
export function leftToFocus(event: KeyboardEvent) {
  const target = event.target;
  if (event.altKey || event.ctrlKey || event.metaKey || document.querySelector('dialog[open]') !== null) {
    return true;
  }
  if (!(target instanceof HTMLElement)) {
    return false;
  }
  if (target.isContentEditable || target.closest('input, textarea, select') !== null) {
    return true;
  }
  return event.key === 'Enter' && target.closest('a, summary, button:not([aria-pressed])') !== null;
}
