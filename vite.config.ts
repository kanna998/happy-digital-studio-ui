import { defineConfig } from 'vite'
import react, { reactCompilerPreset } from '@vitejs/plugin-react'
import babel from '@rolldown/plugin-babel'

// https://vite.dev/config/
export default defineConfig({
  // Ship the optimized site assets only. Keep original photos out of dist.
  publicDir: 'public/site',
  plugins: [
    react(),
    babel({ presets: [reactCompilerPreset()] })
  ],
})
