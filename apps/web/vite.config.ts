import react, { reactCompilerPreset } from '@vitejs/plugin-react'
import babel from '@rolldown/plugin-babel'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    babel({ presets: [reactCompilerPreset()] })
  ],
  server: {
    // /api へのリクエストを API サーバーに転送する。ブラウザからは同じオリジンに見えるので CORS が不要になる
    proxy: {
      '/api': 'http://localhost:3000',
    },
  },
})
