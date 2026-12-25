// SPDX-License-Identifier: AGPL-3.0-or-later
import { build } from 'esbuild'

await build({
	entryPoints: ['src/admin/*.ts'],
	outbase: 'src/admin',
	outdir: 'assets/js',
	bundle: true,
	format: 'iife',
	target: 'es2022',
	charset: 'utf8',
	banner: { js: '// SPDX-License-Identifier: AGPL-3.0-or-later' },
})
