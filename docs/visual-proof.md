# Visual proof

A pull request that changes a screen carries screenshots of every changed screen, each at the
desktop size (1440×900) and the mobile size (390×844). The images never enter the diff: they live on
the `docs/images` orphan branch under `pull-request/<number>/`.

1. From `src/`, build and serve the production build: `pnpm build`, then `pnpm preview` in the
   background.
2. Take the screenshots, one `<name>=<path>` per screen:

   ```
   pnpm screenshots /tmp/shots/<branch> home=/ not-found=/neexistuje
   ```

   A non-zero exit means a page threw; the screen is fixed before anything is pushed.
   `EVILQUIZ_URL` points the script at another server.
3. Open the pull request, its body without images.
4. From the repository root, push the images and print the Screenshots block:

   ```
   .github/scripts/push-pr-images.sh <number> /tmp/shots/<branch>
   ```

5. Paste the printed lines verbatim under `## Screenshots`, nothing else in that section. Every URL
   answers 200 and every line renders as an image; otherwise the body is written again.
