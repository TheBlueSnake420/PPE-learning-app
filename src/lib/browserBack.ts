import { Platform } from 'react-native';

/**
 * Lets a screen hold back the browser's back button (web only; does nothing in the app).
 *
 * The router answers it by resetting its state, which usePreventRemove does not
 * see. So the event has to be stopped before the router gets it. For events on
 * `window`, Chrome calls listeners in the order they were added, capture or not,
 * so this one is added on import: the root layout imports this module, which
 * happens before the router starts listening. Do not import it lazily.
 */
let holdBack: ((event: PopStateEvent) => void) | null = null;

if (Platform.OS === 'web' && typeof window !== 'undefined') {
  window.addEventListener('popstate', (event) => holdBack?.(event), true);
}

/** While set, `onBlocked` runs instead of leaving the current page. Returns a function that lifts it. */
export function holdBackBrowser(onBlocked: () => void): () => void {
  // The router stores an id in each history entry; this is the current page's.
  const ownEntry = window.history.state?.id;
  const handler = (event: PopStateEvent) => {
    event.stopImmediatePropagation();
    if (window.history.state?.id === ownEntry) return; // stepped forward to the page again
    window.history.forward();
    onBlocked();
  };
  holdBack = handler;
  return () => {
    if (holdBack === handler) holdBack = null;
  };
}
