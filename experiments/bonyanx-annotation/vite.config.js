import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'

const local = (path) => fileURLToPath(new URL(path, import.meta.url))

export default defineConfig({
  base: './',
  plugins: [{
    name: 'project-layout-first-paint',
    transformIndexHtml(html) {
      if (!html.includes('<body data-page="project"')) return

      return [{
        tag: 'script',
        children: `{
          const options = new URLSearchParams(location.search);
          const root = document.documentElement;
          if (options.get('case-type') === 'compact') root.dataset.caseType = 'compact';
          if (options.get('case-layout') === 'reading') root.dataset.caseLayout = 'reading';
        }`,
        injectTo: 'head-prepend',
      }]
    },
  }],
  server: { fs: { allow: [local('../..')] } },
  build: {
    rollupOptions: {
      input: {
        home: local('./index.html'),
        case: local('./case/index.html'),
        work: local('./work/index.html'),
        'toolgostar': local('./work/toolgostar.html'),
        'ghahveh-khavarmiane': local('./work/ghahveh-khavarmiane.html'),
        'kala-chemie': local('./work/kala-chemie.html'),
        'poushesh-caspian': local('./work/poushesh-caspian.html'),
        about: local('./about/index.html'),
      },
    },
  },
})
