import babel from '@rolldown/plugin-babel';
import react, { reactCompilerPreset } from '@vitejs/plugin-react';
import { generateMaskableAsset } from '@vite-pwa/assets-generator/api';
import { readFile } from 'node:fs/promises';
import type { Plugin } from 'vite';
import { VitePWA } from 'vite-plugin-pwa';
import { defineConfig } from 'vitest/config';

// The full-bleed icons the platforms crop themselves: the Apple touch icon and the maskable icons.
// Android picks its splash icon by a larger ideal size than its launcher icon, so the largest one is flat.
const splashColor = '#dc5e22';
const appleIcon = { name: 'apple-touch-icon-180x180.png', size: 180, flat: false };
const maskableIcons = [
  { name: 'maskable-icon-192x192.png', size: 192, flat: false },
  { name: 'maskable-icon-256x256.png', size: 256, flat: false },
  { name: 'maskable-icon-333x333.png', size: 333, flat: false },
  { name: 'maskable-icon-512x512.png', size: 512, flat: true },
];
const appIcons = [appleIcon, ...maskableIcons];

async function renderAppIcon(size: number, flat: boolean) {
  const svg = await readFile(new URL('./app/pwa/app-icon.svg', import.meta.url), 'utf8');
  const image = Buffer.from(flat ? svg.replace('fill="url(#tile)"', `fill="${splashColor}"`) : svg);
  const png = await generateMaskableAsset('png', image, size, { padding: 0, outputOptions: { compressionLevel: 9 } });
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
        renderAppIcon(icon.size, icon.flat).then((png) => {
          response.setHeader('Content-Type', 'image/png');
          response.end(png);
        }, next);
      });
    },
    async generateBundle() {
      for (const icon of appIcons) {
        this.emitFile({ type: 'asset', fileName: icon.name, source: await renderAppIcon(icon.size, icon.flat) });
      }
    },
    transformIndexHtml() {
      return [{ tag: 'link', attrs: { rel: 'apple-touch-icon', href: `/${appleIcon.name}` }, injectTo: 'head' }];
    },
  };
}

export default defineConfig({
  plugins: [
    react(),
    babel({ presets: [reactCompilerPreset()] }),
    appIconsPlugin(),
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
