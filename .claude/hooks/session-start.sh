#!/bin/bash
# Prepares a Claude Code on the web container for building and testing the application: pnpm at the
# version package.json pins, the dependencies and the Playwright browser. Idempotent.
set -euo pipefail

# Local machines have their own toolchain; this only fixes up the remote container.
if [ "${CLAUDE_CODE_REMOTE:-}" != "true" ]; then
    exit 0
fi

cd "${CLAUDE_PROJECT_DIR:-$(cd "$(dirname "${BASH_SOURCE[0]}")/../.." && pwd)}/src"

log() { echo "[session-start] $*"; }

PNPM_SPEC=$(node -p 'require("./package.json").packageManager ?? process.exit(1)')
readonly PNPM_SPEC
if [ "pnpm@$(pnpm --version 2>/dev/null || true)" != "$PNPM_SPEC" ]; then
    log "installing $PNPM_SPEC"
    npm install --global --no-audit --no-fund "$PNPM_SPEC" >/dev/null
fi

log "installing dependencies"
pnpm install --frozen-lockfile >/dev/null

log "installing the Playwright browser"
pnpm exec playwright install chromium-headless-shell >/dev/null

log "ready — run 'pnpm verify', 'pnpm test' or 'pnpm dev'"
