// SPDX-License-Identifier: AGPL-3.0-or-later
import { defineConfig } from 'vitest/config'

export default defineConfig({
	test: {
		environment: 'happy-dom',
		include: ['src/__tests__/**/*.test.ts'],
		coverage: { provider: 'v8', include: ['src/**/*.ts'], exclude: ['src/__tests__/**'] },
	},
})
