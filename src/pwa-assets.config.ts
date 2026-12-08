import { defineConfig, minimal2023Preset } from '@vite-pwa/assets-generator/config';

// The maskable and Apple icons come from `app/pwa/app-icon.svg` (vite.config.ts).
export default defineConfig({
  headLinkOptions: { preset: '2023' },
  preset: {
    ...minimal2023Preset,
    maskable: { sizes: [] },
    apple: { sizes: [] },
  },
  images: ['public/favicon.svg'],
});
