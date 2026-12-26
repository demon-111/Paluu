import { readdirSync, readFileSync } from 'node:fs';
import { defineConfig } from 'vite';

// Keep the same classic script usable from file:// and the built site.
// Vite only discovers media referenced directly by the HTML.
export default defineConfig({
  base: './',
  plugins: [{
    name: 'birthday-assets',
    apply: 'build',
    transformIndexHtml: {
      order: 'pre',
      handler(html) {
        return html.replace('<script defer src="./src/js/bundle.js"></script>', '');
      },
    },
    generateBundle() {
      const folder = 'src/img/WhatsApp Unknown 2026-12-25 at 9.26.55 AM';
      const photos = readdirSync(folder).filter(name => name.endsWith('.jpeg'));
      for (const fileName of ['src/js/bundle.js', ...photos.map(name => folder + '/' + name)]) {
        this.emitFile({ type: 'asset', fileName, source: readFileSync(fileName) });
      }
    },
  }, {
    name: 'birthday-script',
    apply: 'build',
    transformIndexHtml(html) {
      return { html: html.replace('stylesheet" crossorigin', 'stylesheet"'), tags: [{ tag: 'script', attrs: { defer: true, src: './src/js/bundle.js' }, injectTo: 'body' }] };
    },
  }],
});

