// SPDX-License-Identifier: AGPL-3.0-or-later
/** @type {import('dependency-cruiser').IConfiguration} */
module.exports = {
	forbidden: [
		{ name: 'no-circular', severity: 'error', from: {}, to: { circular: true } },
		{
			name: 'no-orphans',
			severity: 'warn',
			from: { orphan: true, pathNot: ['^src/(admin|ucp)/[^/]+\\.ts$', '__tests__'] },
			to: {},
		},
		{ name: 'not-to-test', severity: 'error', from: { pathNot: '__tests__' }, to: { path: '__tests__' } },
		{
			name: 'not-to-dev-dep',
			severity: 'error',
			from: { path: '^src', pathNot: '__tests__' },
			to: { dependencyTypes: ['npm-dev'] },
		},
	],
	options: {
		doNotFollow: { path: 'node_modules' },
		tsPreCompilationDeps: true,
		tsConfig: { fileName: 'tsconfig.json' },
	},
}
