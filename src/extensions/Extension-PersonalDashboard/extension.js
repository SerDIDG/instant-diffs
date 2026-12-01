/**
 * EXTENSION: PERSONAL DASHBOARD
 *
 * Adds support for links in the Review changes box via MutationObserver.
 * @see {@link https://www.mediawiki.org/wiki/Extension:PersonalDashboard}
 */

import id from '../../id';
import * as utils from '../../utils';

import './styles.less';

/**
 * Extension configuration options.
 * @type {import('../../Extensions').ExtenstionOptions}
 */
export const schema = {
	name: 'Extension-PersonalDashboard',
	enabled: true,
	hooks: {
		'pageAdjustments': processPageAdjustments,
	},
};

/**
 * Context elements selectors.
 * @type {string[]}
 */
const CONTEXT_SELECTORS = [
	'.personal-dashboard-viewport',
];

/**
 * Processes special pages.
 * @param {import('../id').InstantDiffsNamespace} id
 */
function processPageAdjustments( id ) {
	if ( id.local.mwCanonicalSpecialPageName !== 'PersonalDashboard' ) return;

	// Use mutation observer to detect changes in the DOM
	const observer = new MutationObserver( process );
	CONTEXT_SELECTORS.forEach( selector => {
		const container = document.querySelector( selector );
		if ( !container ) return;

		observer.observe( container, {
			childList: true,
			subtree: true,
		} );
	} );

	// Process the current DOM if it's already loaded
	process();
}

/**
 * Process Personal Dashboard extension.
 */
function process() {
	const $context = $( CONTEXT_SELECTORS.join( ',' ) );
	if ( $context.length === 0 ) return;

	$context
		.find( '.personal-dashboard-feed__card' )
		.attr( 'data-instantdiffs-line', '' );

	const options = JSON.stringify( { setClasses: 'clear' } );
	$context
		.find( 'a.personal-dashboard-feed__card__link' )
		.attr( 'data-instantdiffs-link', 'event' )
		.attr( 'data-instantdiffs-options', options );

	mw.hook( `${ id.config.prefix }.process` ).fire( $context );
}