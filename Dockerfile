# syntax=docker/dockerfile:1

FROM node:26-alpine AS build
WORKDIR /app

COPY src/package.json src/pnpm-lock.yaml ./
RUN npm install --global --no-audit --no-fund "$(node -p 'require("./package.json").packageManager')" \
    && pnpm install --frozen-lockfile

COPY src/ ./
# CI has already type-checked this commit; the image only bundles it.
RUN pnpm exec vite build

FROM nginxinc/nginx-unprivileged:1.31-alpine AS final

COPY deploy/nginx/ /etc/nginx/conf.d/
COPY --from=build /app/dist/ /usr/share/nginx/html/
# The image is published to a public registry and travels without the repository around it.
COPY LICENSE.txt /usr/share/licenses/evilquiz/LICENSE.txt

EXPOSE 8080

HEALTHCHECK --interval=30s --timeout=5s --start-period=5s --retries=3 \
    CMD wget --quiet --spider http://127.0.0.1:8080/healthz || exit 1
