/**
 * @fileoverview Objects used to manage a toast popup
 * Supports success, error, and info types
 * These objects are kept separate from the provider, so fast refresh (in Vite) continues to work
 */

import { createContext } from "react";

export type ToastVariant = 'success' | 'error' | 'info';

// A single toast, as stored in the provider's list and rendered by the container
export interface ToastItem {
  id: number;
  message: string;
  variant: ToastVariant;
}

// The functions components call to show a toast. The provider supplies the real implementations
export interface ToastApi {
  success: (message: string) => void;
  error: (message: string) => void;
  info: (message: string) => void;
}

// This context only holds the functions from before
export const ToastContext = createContext<ToastApi | null>(null);
