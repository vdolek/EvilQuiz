# GitHub

- Never push to `master`. Work goes through a pull request from a branch.
- Commit every logical unit that stands on its own; push every commit as it is made.
- A behaviour change in a category `tests.md` names carries a test; docs change in the code's
  commit.
- A pull request is one topic, opened ready for review. The body fills
  `.github/pull_request_template.md`; a changed screen carries desktop and mobile screenshots
  per `docs/visual-proof.md`, linked by branch, not commit. Title and description match the diff.
- A pull request that changes behaviour goes to the owner only reviewed: `/code-review high`, a
  rework on its own diff `/code-review medium`. Any change to stored data, Markdown rendering, the
  image, `deploy/`, a workflow, script or hook also gets `/security-review`. Findings are fixed
  first; a `.github/code_review_template.md` comment records it.
- An agent's pull request is labelled `agent-in-progress` during work, `agent-done` at handover.
- Work that builds on an open pull request is a new pull request based on its branch.
- The full gate is CI on GitHub; locally runs `pnpm verify` or the check of the change.
- Never merge and never resolve a review conversation. The owner does both.
- The repository is public. No personal data anywhere.
