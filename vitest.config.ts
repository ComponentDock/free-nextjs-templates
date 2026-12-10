import { defineConfig } from 'vitest/config'

export default defineConfig({
  test: {
    projects: ['apps/*', 'packages/*'],
    // Heavy App renders in jsdom can exceed the 5s default under CPU
    // contention (observed as flaky "Test timed out" in the React pipeline's
    // gate). 15s gives legitimately slow renders headroom.
    // NOTE: this root value only applies to the root project — each
    // workspace's vitest.config.ts must set its own `testTimeout: 15000`.
    testTimeout: 15000,
    coverage: {
      // Enable coverage from the CONFIG instead of the `--coverage` CLI flag:
      // with the CLI flag every project instance builds its coverage provider
      // from the root config and they race over the shared `coverage/.tmp`
      // directory (observed as intermittent "ENOENT: coverage-*.json" crashes
      // in the React pipeline). Config-based enabling keeps a single (root)
      // provider, so the shared .tmp directory has exactly one owner.
      enabled: true,
      provider: 'v8',
      reporter: ['text', 'json-summary'],
      include: ['apps/*/src/**', 'packages/*/src/**'],
      exclude: [
        '**/*.test.*',
        '**/__tests__/**',
        '**/test/**',
        '**/*.config.*',
        '**/*.css',
        // Framework-generated: Next.js writes this ambient-declaration file
        // (it references next-env types); it contains no executable code.
        '**/*.d.ts',
      ],
      thresholds: {
        lines: 100,
        functions: 100,
        branches: 100,
        statements: 100,
      },
    },
  },
})
