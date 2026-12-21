/**
 * ESLint flat config. Extends the `@wordpress/scripts` default config.
 */

/**
 * WordPress dependencies
 */
import defaultConfig from '@wordpress/scripts/config/eslint.config.cjs';

export default [
	{
		ignores: [
			'artifacts/**',
			'build/**',
			'dist/**',
			'node_modules/**',
			'release/**',
			'vendor/**',
		],
	},
	...defaultConfig,
	{
		files: [ 'src/**/*.js' ],
		settings: {
			// Provided by WordPress at runtime (the build marks them as externals).
			'import/core-modules': [
				'@wordpress/blocks',
				'@wordpress/components',
				'@wordpress/i18n',
			],
		},
	},
];
