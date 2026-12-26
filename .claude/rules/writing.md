# Writing

Applies to every text produced: documentation, AI instructions, code comments, commit messages,
pull requests, comments, issues, chat.

- Say it in the fewest words that still hold.
- Write plain declarative sentences. No metaphors, no aphorisms, no rhetorical structure.
- State what holds, not why. Give a reason only in an ADR or where the text misleads without it.
- No filler: no recaps, no lead-in sentences, no narrating a diff in words.
- Report a verification by its result: no protocol, no tables of evidence, no pasted tool output.
- Comment code in one or two lines, only where the code cannot say it. Rationale goes in the
  commit message.
- Documentation and UI strings (no i18n layer) are Czech. All else committed is English, as are
  commit messages and pull request titles. Every other GitHub text is English first, then `---`,
  then the same in Czech; the Czech part of a pull request body opens with the Czech title as a
  heading. Chat follows the user's language.
