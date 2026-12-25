// SPDX-License-Identifier: AGPL-3.0-or-later
// Stack Standards → TypeScript and JavaScript §5, as a flat config. Warnings are ratcheted, errors never allowed.
import comments from '@eslint-community/eslint-plugin-eslint-comments/configs'
import vitest from '@vitest/eslint-plugin'
import prettier from 'eslint-config-prettier'
import importX from 'eslint-plugin-import-x'
import promise from 'eslint-plugin-promise'
import tseslint from 'typescript-eslint'

export default tseslint.config(
	{ ignores: ['assets/js/**', 'vendor/**', 'node_modules/**', '.venv/**', '.ci/**', 'tools/**', '*.cjs', '*.mjs'] },
	...tseslint.configs.strictTypeChecked,
	...tseslint.configs.stylisticTypeChecked,
	comments.recommended,
	promise.configs['flat/recommended'],
	importX.flatConfigs.recommended,
	{
		settings: { 'import-x/resolver': { node: { extensions: ['.ts', '.js', '.mjs'] } } },
		languageOptions: {
			parserOptions: {
				projectService: true,
				tsconfigRootDir: import.meta.dirname,
			},
		},
		rules: {
			'@typescript-eslint/no-explicit-any': 'warn',
			'@typescript-eslint/no-non-null-assertion': 'warn',
			'@typescript-eslint/consistent-type-imports': ['warn', { prefer: 'type-imports' }],
			'@typescript-eslint/consistent-type-exports': ['warn', { fixMixedExportsWithInlineTypeSpecifier: true }],
			'@typescript-eslint/no-import-type-side-effects': 'warn',
			'@typescript-eslint/method-signature-style': ['warn', 'property'],
			'@typescript-eslint/explicit-function-return-type': [
				'warn',
				{ allowExpressions: true, allowTypedFunctionExpressions: true, allowHigherOrderFunctions: true },
			],
			'@typescript-eslint/explicit-module-boundary-types': 'warn',
			'@typescript-eslint/ban-ts-comment': [
				'warn',
				{
					'ts-expect-error': 'allow-with-description',
					'ts-ignore': true,
					'ts-nocheck': true,
					minimumDescriptionLength: 5,
				},
			],
			'@typescript-eslint/naming-convention': [
				'warn',
				{ selector: 'default', format: ['camelCase'] },
				{ selector: 'variable', format: ['camelCase', 'UPPER_CASE', 'PascalCase'] },
				{ selector: 'typeLike', format: ['PascalCase'] },
				{ selector: 'enumMember', format: ['PascalCase', 'UPPER_CASE'] },
				{ selector: 'import', format: null },
				{ selector: 'objectLiteralProperty', format: null },
			],
			'@typescript-eslint/prefer-readonly': 'warn',
			'@typescript-eslint/promise-function-async': 'warn',
			'@typescript-eslint/return-await': ['warn', 'in-try-catch'],
			'@typescript-eslint/switch-exhaustiveness-check': 'warn',
			'@typescript-eslint/strict-boolean-expressions': 'warn',
			'@typescript-eslint/require-array-sort-compare': ['warn', { ignoreStringArrays: true }],
			'@typescript-eslint/no-shadow': ['warn', { builtinGlobals: true, hoist: 'all' }],
			'no-restricted-syntax': [
				'warn',
				{
					selector:
						'TSAsExpression > TSTypeReference[typeName.name="Record"] > TSTypeParameterInstantiation > TSAnyKeyword',
					message:
						'Avoid `as Record<string, any>`. Type precisely; `Record<string, unknown>` only at framework boundaries.',
				},
				{ selector: 'TSAsExpression > TSUnknownKeyword', message: 'Avoid `as unknown`. Validate at the boundary.' },
				{
					selector: 'TSAsExpression[typeAnnotation.type="TSAnyKeyword"]',
					message: 'Avoid `as any`. Fix the type at its source.',
				},
				{ selector: 'TSTypeAnnotation > TSUnknownKeyword', message: '`unknown` outside `catch` is a smell.' },
			],
			'import-x/order': [
				'warn',
				{
					groups: ['builtin', 'external', 'internal', 'parent', 'sibling', 'index'],
					'newlines-between': 'never',
					alphabetize: { order: 'asc' },
				},
			],
			'import-x/no-unresolved': 'off',
			'import-x/no-self-import': 'warn',
			'import-x/no-useless-path-segments': 'warn',
			'import-x/no-duplicates': 'warn',
			'import-x/first': 'warn',
			'import-x/newline-after-import': 'warn',
			'@eslint-community/eslint-comments/no-unlimited-disable': 'error',
			'@eslint-community/eslint-comments/disable-enable-pair': 'error',
			complexity: ['warn', 25],
			'max-depth': ['warn', 5],
			eqeqeq: ['warn', 'always'],
			curly: ['warn', 'all'],
			'prefer-template': 'warn',
			'prefer-const': 'warn',
			'no-var': 'warn',
			'no-eval': 'warn',
			'no-implied-eval': 'warn',
			'no-new-func': 'warn',
			'no-debugger': 'warn',
			'no-alert': 'warn',
			'no-console': ['warn', { allow: ['warn', 'error'] }],
			'no-param-reassign': ['warn', { props: false }],
			'no-await-in-loop': 'warn',
			'no-promise-executor-return': 'warn',
			'require-atomic-updates': 'warn',
			'array-callback-return': 'warn',
			'no-self-compare': 'warn',
			'no-template-curly-in-string': 'warn',
			'no-unreachable-loop': 'warn',
			'no-useless-concat': 'warn',
			'no-useless-return': 'warn',
			'no-lonely-if': 'warn',
			'no-unneeded-ternary': 'warn',
			'no-constant-binary-expression': 'warn',
		},
	},
	{
		files: ['src/__tests__/**/*.test.ts'],
		...vitest.configs.recommended,
		rules: {
			...vitest.configs.recommended.rules,
			'vitest/no-focused-tests': 'error',
			'vitest/no-disabled-tests': 'warn',
			'vitest/no-identical-title': 'warn',
			'vitest/consistent-test-it': 'warn',
			'vitest/valid-expect': 'warn',
			'vitest/valid-title': 'warn',
			'vitest/no-conditional-tests': 'warn',
			'vitest/no-conditional-in-test': 'warn',
			'vitest/no-conditional-expect': 'warn',
		},
	},
	{
		files: ['src/__tests__/**', '*.config.*'],
		rules: {
			'@typescript-eslint/no-explicit-any': 'off',
			'@typescript-eslint/explicit-function-return-type': 'off',
			'@typescript-eslint/explicit-module-boundary-types': 'off',
			'@typescript-eslint/naming-convention': 'off',
		},
	},
	prettier,
)
