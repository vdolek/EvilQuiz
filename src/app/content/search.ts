/** Folds case and diacritics, so that `zastupitelstvi` finds `Zastupitelství`. */
export function fold(text: string) {
  return text.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();
}
