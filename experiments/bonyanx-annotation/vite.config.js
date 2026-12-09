import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'

const local = (path) => fileURLToPath(new URL(path, import.meta.url))

export default defineConfig({
  base: './',
  plugins: [{
    name: 'project-title-first-paint',
    transformIndexHtml(html) {
      if (!html.includes('<body data-page="project"')) return

      return [{
        tag: 'script',
        children: `if (new URLSearchParams(location.search).get('case-type') === 'compact') {
          document.documentElement.dataset.caseType = 'compact';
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
