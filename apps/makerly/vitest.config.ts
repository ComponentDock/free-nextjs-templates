import { defineConfig } from 'vitest/config'

export default defineConfig({
  // The app's tsconfig sets "jsx": "preserve" (required by Next.js). Vite 8's
  // oxc transform honors that tsconfig and would emit raw JSX, which then
  // fails to parse in the SSR pipeline ("Unexpected JSX expression"). Force
  // the automatic runtime so tests execute in plain Node.
  oxc: { jsx: { runtime: 'automatic' } },
  test: {
    globals: true,
    testTimeout: 15000,
    environment: 'jsdom',
    setupFiles: ['./src/test/setup.ts'],
    include: ['src/**/*.{test,spec}.{ts,tsx}'],
  },
})
