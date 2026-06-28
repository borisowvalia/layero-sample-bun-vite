import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Standard Vite + React. The point of this fixture is the *package manager*:
// a committed bun.lockb makes Layero detect bun and run `bun install` (frozen)
// through the verdaccio mirror, then `bun run build`.
export default defineConfig({
  plugins: [react()],
})
