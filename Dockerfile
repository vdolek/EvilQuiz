# syntax=docker/dockerfile:1

FROM node:26-alpine AS build
WORKDIR /app

COPY src/package.json src/pnpm-lock.yaml src/pnpm-workspace.yaml ./
RUN npm install --global --no-audit --no-fund "$(node -p 'require("./package.json").packageManager')" \
    && pnpm install --frozen-lockfile

COPY src/ ./
# CI has already type-checked this commit; the image only bundles it.
# Below the installed packages, whose cache a new commit keeps.
ARG VERSION=0.0.0
ARG SOURCE_REVISION
ARG SOURCE_DATE
ARG BUILD_DATE
RUN pnpm exec vite build

FROM nginxinc/nginx-unprivileged:1.31-alpine AS final

COPY deploy/nginx/ /etc/nginx/conf.d/
COPY --from=build /app/dist/ /usr/share/nginx/html/
# The image is published to a public registry and travels without the repository around it.
COPY LICENSE.txt /usr/share/licenses/evilquiz/LICENSE.txt

EXPOSE 8080

# -Y off: busybox wget would send the probe through http_proxy and ignores no_proxy.
HEALTHCHECK --interval=30s --timeout=5s --start-period=5s --retries=3 \
    CMD wget -Y off --quiet --spider http://127.0.0.1:8080/healthz || exit 1
