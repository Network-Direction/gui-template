/**
 * @fileoverview A custom React hook to report whether the screen is small
 * @exports useIsMobile
 */

import { useSyncExternalStore } from 'react';

// Import config (variables)
import { MOBILE_QUERY } from '../config/responsive';


/**
 * Tells React how to listen for changes. React calls this once, and calls the
 * returned function to stop listening.
 *
 * @param onChange - React's callback, to be called whenever the screen size crosses the breakpoint
 */
function subscribe(onChange: () => void) {
  const mql = window.matchMedia(MOBILE_QUERY);
  mql.addEventListener('change', onChange);
  return () => mql.removeEventListener('change', onChange);
}

// Tells React the current value. It is read during render, so the first paint is already correct
function getSnapshot() {
  return window.matchMedia(MOBILE_QUERY).matches;
}

/**
 * A custom React hook to check for a small screen.
 * The breakpoint is defined once, in config/responsive.ts.
 * CSS can't read that value, so components add a 'mobile' class when this is true.
 *
 * @returns true when the screen matches MOBILE_QUERY
 */
export function useIsMobile() {
  return useSyncExternalStore(subscribe, getSnapshot);
}
