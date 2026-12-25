import { afterEach, expect, it } from 'vitest';
import { leftToFocus } from '@/practice/keys';

afterEach(() => {
  document.body.replaceChildren();
});

it('leaves every key to an open dialog', () => {
  const dialog = document.createElement('dialog');
  document.body.append(dialog);
  const key = new KeyboardEvent('keydown', { key: '1' });
  expect(leftToFocus(key)).toBe(false);

  dialog.setAttribute('open', '');
  expect(leftToFocus(key)).toBe(true);
});
