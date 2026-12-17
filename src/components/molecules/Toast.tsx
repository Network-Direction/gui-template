/**
 * @fileoverview A single toast notification
 * @exports Toast
 */

import { useEffect, useRef, useCallback, type CSSProperties } from "react";
import type { ToastItem, ToastVariant } from "../../context/toastContextObject";

import { DISMISS_AFTER_MS } from "../../config/toast";
import "./Toast.css";

// Icons for each variant
import { type IconType } from "react-icons";
import {
  FaCircleCheck,
  FaCircleInfo,
  FaCircleExclamation,
} from "react-icons/fa6";

interface ToastProps extends ToastItem {
  /** Function to be called with the id when the toast should be removed */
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
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const startTimeRef = useRef<number>(0);
  const remainingRef = useRef<number>(DISMISS_AFTER_MS[variant]);

  /* Timer can be started and paused.
     When hovering over the toast, the timer pauses
     When removing focus from the toast, the timer resumes */
  const startTimer = useCallback(() => {
    if (timerRef.current !== null) return;
    startTimeRef.current = Date.now();
    timerRef.current = setTimeout(() => {
      onDismiss(id);
    }, remainingRef.current);
  }, [id, onDismiss]);

  const pauseTimer = useCallback(() => {
    if (timerRef.current !== null) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
      const elapsed = Date.now() - startTimeRef.current;
      remainingRef.current = Math.max(0, remainingRef.current - elapsed);
    }
  }, []);

  useEffect(() => {
    startTimer();
    return pauseTimer;
  }, [startTimer, pauseTimer]);

  const Icon = ICONS[variant];

  return (
    // 'alert' is announced immediately by screen readers, 'status' waits for a pause
    <div
      className={`toast toast-${variant}`}
      role={variant === "error" ? "alert" : "status"}
      style={
        {
          "--toast-lifetime": `${DISMISS_AFTER_MS[variant]}ms`,
        } as CSSProperties
      }
      onFocus={pauseTimer}
      onBlur={startTimer}
      onPointerEnter={pauseTimer}
      onPointerLeave={startTimer}
    >
      <span className="toast-icon" aria-hidden="true">
        <Icon />
      </span>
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
