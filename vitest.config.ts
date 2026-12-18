import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    // Les paquets @rotomeca publient des imports ESM sans extension : on les fait traiter par Vite.
    server: { deps: { inline: [/@rotomeca/] } },
    environment: 'happy-dom',
    include: ['tests/**/*.test.ts'],
    coverage: {
      provider: 'v8',
      include: ['src/**/*.ts'],
      reporter: ['text', 'lcov'],
    },
  },
});
