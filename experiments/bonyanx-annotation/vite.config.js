import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'

const local = (path) => fileURLToPath(new URL(path, import.meta.url))

export default defineConfig({
  base: './',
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
