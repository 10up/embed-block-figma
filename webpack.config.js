const defaultConfig = require( '@wordpress/scripts/config/webpack.config' );
const path = require( 'path' );

// The plugin loads dist/js/figma-embed.js and its asset file (Block::block_editor_assets()).
module.exports = {
	...defaultConfig,
	entry: {
		'figma-embed': path.resolve(
			process.cwd(),
			'src/assets/js',
			'figma-embed.js'
		),
	},
	output: {
		...defaultConfig.output,
		path: path.resolve( process.cwd(), 'dist' ),
		filename: 'js/[name].js',
	},
};
