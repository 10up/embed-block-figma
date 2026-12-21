<?php
/**
 * Plugin class
 *
 * @package FigmaBlock
 */

namespace FigmaBlock;

/**
 * Main plugin class
 */
class Plugin {

	/**
	 * Plugin singleton instance.
	 *
	 * @var Plugin $instance Plugin Singleton instance
	 */
	public static $instance = null;

	/**
	 * Lazy initialize the plugin.
	 *
	 * @return Plugin
	 */
	public static function get_instance() {
		if ( is_null( self::$instance ) ) {
			self::$instance = new Plugin();
		}

		return self::$instance;
	}

	/**
	 * Setup needed hooks.
	 *
	 * @return void
	 */
	public function enable() {
		add_action( 'init', array( $this, 'init' ), 20 );
	}

	/**
	 * Initializes the plugin.
	 *
	 * @return void
	 */
	public function init() {
		$block = new Block();
		$block->setup();
	}
}
