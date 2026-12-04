import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

function resolveSiteUrl() {
  const raw =
    process.env.SITE_URL ||
    (process.env.VERCEL_ENV === 'production' && process.env.VERCEL_PROJECT_PRODUCTION_URL) ||
    process.env.VERCEL_URL ||
    '';
  if (!raw) return '';
  const withProtocol = /^https?:\/\//i.test(raw) ? raw : `https://${raw}`;
  return withProtocol.replace(/\/+$/, '');
}

function socialMetaPlugin() {
  return {
    name: 'social-meta-url',
    transformIndexHtml(html) {
      const siteUrl = resolveSiteUrl();
      if (!siteUrl) {
        return html
          .replace(/\s*<meta property="og:url"[^>]*>/, '')
          .replace(/\s*<link rel="canonical"[^>]*>/, '')
          .replaceAll('__SITE_URL__', '');
      }
      return html.replaceAll('__SITE_URL__', siteUrl);
    },
  };
}

export default defineConfig({
  plugins: [react(), socialMetaPlugin()],
  build: {
    target: 'es2019',
    cssCodeSplit: false,
    assetsInlineLimit: 2048,
  },
});
