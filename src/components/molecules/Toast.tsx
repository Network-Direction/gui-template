/**
 * @fileoverview A single toast notification
 * @exports Toast
 */


import { useEffect } from 'react';
import type { ToastItem, ToastVariant } from '../../context/toastContextObject';

import { DISMISS_AFTER_MS } from '../../config/toast';
import './Toast.css';

// Icons for each variant
import { type IconType } from 'react-icons';
import { 
  FaCircleCheck,
  FaCircleInfo,
  FaCircleExclamation
} from "react-icons/fa6";


export interface ToastProps extends ToastItem {
  onDismiss: (id: number) => void;
}

const ICONS: Record<ToastVariant, IconType> = {
  success: FaCircleCheck,
  info: FaCircleInfo,
  error: FaCircleExclamation,
};


/**
 * A single toast. Dismisses itself after a delay, or when the close button is clicked.
 *
 * @param id - Unique id, used to tell the provider which toast to remove
 * @param message - The text to show
 * @param variant - success, error or info
 * @param onDismiss - Called with the id when the toast should be removed
 */
export function Toast({ id, message, variant, onDismiss }: ToastProps) {
  useEffect(() => {
    const timer = setTimeout(() => onDismiss(id), DISMISS_AFTER_MS[variant]);

    // Cancel the timer if the toast is closed early (or the effect re-runs), so it never fires on a removed toast
    return () => clearTimeout(timer);
  }, [id, variant, onDismiss]);
  const Icon = ICONS[variant];

  return (
    // 'alert' is announced immediately by screen readers, 'status' waits for a pause
    <div className={`toast toast-${variant}`} role={variant === 'error' ? 'alert' : 'status'}>
      <span className="toast-icon" aria-hidden="true"><Icon /></span>
      <p className="toast-message">{message}</p>
      <button
        className="toast-close"
        type="button"
        aria-label="Dismiss notification"
        onClick={() => onDismiss(id)}
      >
        ×
      </button>
    </div>
  );
}
