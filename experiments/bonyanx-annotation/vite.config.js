import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'

const local = (path) => fileURLToPath(new URL(path, import.meta.url))

export default defineConfig({
  base: './',
  plugins: [{
    name: 'case-options-first-paint',
    transformIndexHtml(html) {
      const isTextCase = html.includes('<body data-page="project"')
      if (!isTextCase && !html.includes('<body data-page="case"')) return

      return [{
        tag: 'script',
        children: `{
          const options = new URLSearchParams(location.search);
          const root = document.documentElement;
          ${isTextCase ? `
            const caseType = options.get('case-type');
            const caseLayout = options.get('case-layout');
            if (caseType === 'display' || caseType === 'compact') root.dataset.caseType = caseType;
            if (caseLayout === 'reading' || caseLayout === 'wide') root.dataset.caseLayout = caseLayout;
          ` : ''}
          const caseArrival = options.get('case-arrival');
          if (caseArrival === 'mark' || caseArrival === 'settle') root.dataset.caseArrival = caseArrival;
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
