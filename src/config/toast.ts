/**
 * @fileoverview Variables used with toast popups
 *
 * @exports DISMISS_AFTER_MS - The time each toast variant stays on the screen.
 * @exports MAX_TOASTS - The number of toasts that can be displayed at one time.
 */

import type { ToastVariant } from "../context/toastContextObject";

// The time the messages stay on the screen
export const DISMISS_AFTER_MS: Record<ToastVariant, number> = {
  success: 4000,
  info: 4000,
  error: 6000,
};

// The number of toasts that can be displayed at one time
export const MAX_TOASTS = 5;
