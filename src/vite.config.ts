import babel from '@rolldown/plugin-babel';
import react, { reactCompilerPreset } from '@vitejs/plugin-react';
import { generateMaskableAsset } from '@vite-pwa/assets-generator/api';
import { readFile } from 'node:fs/promises';
import type { Plugin, PreviewServer } from 'vite';
import { VitePWA } from 'vite-plugin-pwa';
import { defineConfig } from 'vitest/config';
import type { BuildInfo } from './app/build';

// The full-bleed icons the platforms crop themselves, derived from the logo (docs/app-icons.md).
const splashColor = '#dc5e22';
const appleIcon = { name: 'apple-touch-icon-180x180.png', size: 180, source: 'logo' } as const;
const maskableIcons = [
  { name: 'maskable-icon-192x192.png', size: 192, source: 'maskable' },
  { name: 'maskable-icon-256x256.png', size: 256, source: 'maskable' },
  { name: 'maskable-icon-333x333.png', size: 333, source: 'maskable' },
  { name: 'maskable-icon-512x512.png', size: 512, source: 'splash' },
] as const;
const appIcons = [appleIcon, ...maskableIcons] as const;

async function renderAppIcon(size: number, source: 'logo' | 'maskable' | 'splash') {
  const logo = (await readFile(new URL('./public/favicon.svg', import.meta.url), 'utf8')).replace(/ rx="[^"]*"/, '');
  const maskable = logo.replace('scale(0.9)', 'scale(0.74)');
  if (maskable === logo) throw new Error('favicon.svg has no scale(0.9) group');
  const svg = { logo, maskable, splash: maskable.replace('fill="url(#tile)"', `fill="${splashColor}"`) }[source];
  const png = await generateMaskableAsset('png', Buffer.from(svg), size, {
    padding: 0,
    outputOptions: { compressionLevel: 9 },
  });
  return png.toBuffer();
}

function appIconsPlugin(): Plugin {
  return {
    name: 'evilquiz-app-icons',
    configureServer(server) {
      server.middlewares.use((request, response, next) => {
        const icon = appIcons.find((item) => request.url === `/${item.name}`);
        if (!icon) {
          next();
          return;
        }
        renderAppIcon(icon.size, icon.source).then((png) => {
          response.setHeader('Content-Type', 'image/png');
          response.end(png);
        }, next);
      });
    },
    async generateBundle() {
      for (const icon of appIcons) {
        this.emitFile({ type: 'asset', fileName: icon.name, source: await renderAppIcon(icon.size, icon.source) });
      }
    },
    transformIndexHtml() {
      return [{ tag: 'link', attrs: { rel: 'apple-touch-icon', href: `/${appleIcon.name}` }, injectTo: 'head' }];
    },
  };
}

// The image build passes the values (Dockerfile); a local build has only the default version.
const build: BuildInfo = {
  version: process.env.VERSION ?? '0.0.0',
  commit: process.env.SOURCE_REVISION ?? null,
  committedAt: process.env.SOURCE_DATE ?? null,
  builtAt: process.env.BUILD_DATE ?? null,
};

// The web server answers /version with the emitted file, the dev and the preview server with the same JSON.
function versionPlugin(): Plugin {
  const source = JSON.stringify(build);
  const serve = ({ middlewares }: Pick<PreviewServer, 'middlewares'>) => {
    middlewares.use('/version', (_request, response) => {
      response.setHeader('Content-Type', 'application/json').end(source);
    });
  };
  return {
    name: 'evilquiz-version',
    configureServer: serve,
    configurePreviewServer: serve,
    generateBundle() {
      this.emitFile({ type: 'asset', fileName: 'version.json', source });
    },
  };
}

export default defineConfig({
  define: { __BUILD__: JSON.stringify(build) },
  plugins: [
    react(),
    babel({ presets: [reactCompilerPreset()] }),
    appIconsPlugin(),
    versionPlugin(),
    VitePWA({
      registerType: 'prompt',
      injectRegister: false,
      manifest: {
        id: '/',
        name: 'EvilQuiz',
        short_name: 'EvilQuiz',
        description: 'Procvičování testových otázek',
        lang: 'cs',
        theme_color: '#ffffff',
        background_color: splashColor,
        icons: [
          { src: 'pwa-64x64.png', sizes: '64x64', type: 'image/png' },
          { src: 'pwa-192x192.png', sizes: '192x192', type: 'image/png' },
          { src: 'pwa-512x512.png', sizes: '512x512', type: 'image/png' },
          ...maskableIcons.map((icon) => ({
            src: icon.name,
            sizes: `${String(icon.size)}x${String(icon.size)}`,
            type: 'image/png',
            purpose: 'maskable',
          })),
        ],
      },
      pwaAssets: { config: true, injectThemeColor: false },
      workbox: {
        globPatterns: ['**/*.{js,css,html,svg,png,ico,woff2}'],
        // Answered by the web server, not by the app.
        navigateFallbackDenylist: [/^\/version$/],
      },
    }),
  ],
  build: {
    rolldownOptions: {
      output: {
        // The content, the libraries and the app code change apart, so a release keeps the unchanged parts cached.
        codeSplitting: {
          groups: [
            { name: 'content', test: /app[\\/]content[\\/].*\.json$/ },
            { name: 'vendor', test: /node_modules[\\/]/ },
          ],
        },
      },
    },
  },
  resolve: {
    tsconfigPaths: true,
  },
  test: {
    environment: 'jsdom',
    setupFiles: ['./app/test/setup.ts'],
    include: ['app/**/*.test.{ts,tsx}'],
  },
});
