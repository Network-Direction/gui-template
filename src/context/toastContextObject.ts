/**
 * @fileoverview Objects used to manage a toast popup.
 * Supports success, error, and info types.
 * These objects are kept separate from the provider, so fast refresh (in Vite) continues to work.
 * @exports ToastVariant
 * @exports ToastItem
 * @exports ToastApi
 * @exports ToastContext
 */

import { createContext } from "react";

export type ToastVariant = "success" | "error" | "info";

// A single toast, as stored in the provider's list and rendered by the container
export interface ToastItem {
  /** Unique id, used to tell the provider which toast to remove */
  id: number;
  /** The text to show */
  message: string;
  /** success, error or info */
  variant: ToastVariant;
}

// The functions components call to show a toast. The provider supplies the real implementations
export interface ToastApi {
  /** The 'success' toast function */
  success: (message: string) => void;
  /** The 'error' toast function */
  error: (message: string) => void;
  /** The 'info' toast function */
  info: (message: string) => void;
}

// This context only holds the functions from before
export const ToastContext = createContext<ToastApi | null>(null);
