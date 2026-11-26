import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import { defineConfig } from 'vite';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig(({ command }) => {
  return {
    plugins: [
      react(),
      tailwindcss(),
      ...(command === 'build'
        ? [
            VitePWA({
        registerType: 'autoUpdate',
        includeAssets: ['favicon.ico', 'icon.svg'],
        manifest: {
          id: '/',
          name: 'Smart Garments Academy (আসাদুল ইসলাম)',
          short_name: 'Smart Garments Academy',
          description: 'Smart Garments Academy — গার্মেন্টস ও টেক্সটাইল ফ্যাক্টরি শিক্ষা, ২৫ সেক্টর, ৩৭টি পদের বই, ২৮+ ক্যালকুলেটর, মেশিন টাইমিং ও টেক প্যাক গাইড। ডেভেলপার: মোঃ আসাদুল ইসলাম।',
          theme_color: '#0f172a',
          background_color: '#0f172a',
          display: 'standalone',
          orientation: 'portrait-primary',
          start_url: '/',
          scope: '/',
          categories: ['productivity', 'business', 'utilities'],
          shortcuts: [
            {
              name: 'স্যাম্পল ফ্লোর বোর্ড',
              short_name: 'Floor Board',
              url: '/?tab=floor',
              icons: [{ src: '/icon.svg', sizes: '192x192', type: 'image/svg+xml' }]
            },
            {
              name: 'গাইড ও মেশিন টাইমিং',
              short_name: 'Guides',
              url: '/?tab=guides',
              icons: [{ src: '/icon.svg', sizes: '192x192', type: 'image/svg+xml' }]
            },
            {
              name: 'গার্মেন্টস A-Z ম্যানুয়াল',
              short_name: 'Garments A-Z',
              url: '/?tab=garments-a2z',
              icons: [{ src: '/icon.svg', sizes: '192x192', type: 'image/svg+xml' }]
            }
          ],
          icons: [
            {
              src: '/icon.svg',
              sizes: '192x192 512x512',
              type: 'image/svg+xml',
              purpose: 'any'
            },
            {
              src: '/icon.svg',
              sizes: '512x512',
              type: 'image/svg+xml',
              purpose: 'maskable'
            }
          ]
        },
        workbox: {
          cleanupOutdatedCaches: true,
          skipWaiting: true,
          clientsClaim: true,
          navigateFallbackDenylist: [/^\/__/, /^\/api/],
          maximumFileSizeToCacheInBytes: 5 * 1024 * 1024,
          globPatterns: ['**/*.{js,css,html,ico,png,jpg,svg,woff,woff2}'],
          runtimeCaching: [
            {
              urlPattern: /^https:\/\/fonts\.googleapis\.com\/.*/i,
              handler: 'CacheFirst',
              options: {
                cacheName: 'google-fonts-cache',
                expiration: {
                  maxEntries: 10,
                  maxAgeSeconds: 60 * 60 * 24 * 365,
                },
                cacheableResponse: {
                  statuses: [0, 200],
                },
              },
            },
            {
              urlPattern: /^https:\/\/fonts\.gstatic\.com\/.*/i,
              handler: 'CacheFirst',
              options: {
                cacheName: 'gstatic-fonts-cache',
                expiration: {
                  maxEntries: 10,
                  maxAgeSeconds: 60 * 60 * 24 * 365,
                },
                cacheableResponse: {
                  statuses: [0, 200],
                },
              },
            },
          ]
        },
        devOptions: {
          enabled: false,
        }
            })
          ]
        : [])
    ],
    resolve: {
      alias: {
        '@': path.resolve(import.meta.dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      hmr: process.env.DISABLE_HMR !== 'true',
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
