# syntax=docker/dockerfile:1

FROM node:26-alpine@sha256:6bd9ab43c0ec0190ca7b2d193906cb8b7edf6e7f4afa43ddeccd6452710bffb5 AS build
WORKDIR /app

COPY src/package.json src/pnpm-lock.yaml ./
RUN npm install --global --no-audit --no-fund "$(node -p 'require("./package.json").packageManager')" \
    && pnpm install --frozen-lockfile

COPY src/ ./
# CI has already type-checked this commit; the image only bundles it.
RUN pnpm exec vite build

FROM nginxinc/nginx-unprivileged:1.31-alpine@sha256:b5047b9b76845eac124358373c6852377c52e4b05834a47647e955dd91cb8f1e AS final

COPY deploy/nginx/ /etc/nginx/conf.d/
COPY --from=build /app/dist/ /usr/share/nginx/html/
# The image is published to a public registry and travels without the repository around it.
COPY LICENSE.txt /usr/share/licenses/evilquiz/LICENSE.txt

EXPOSE 8080

HEALTHCHECK --interval=30s --timeout=5s --start-period=5s --retries=3 \
    CMD wget --quiet --spider http://127.0.0.1:8080/healthz || exit 1
