/**
 * @fileoverview Provider for the Toast pop up.
 * @exports ToastProvider
 */

import { useState, useRef, useCallback, useMemo, type ReactNode } from 'react';

import { ToastContext, type ToastApi, type ToastItem, type ToastVariant } from './toastContextObject';
import { ToastContainer } from '../components/organisms/ToastContainer';

// Import config (variables)
import { MAX_TOASTS } from '../config/toast';


/**
 * Holds the list of visible toasts, and shares functions to add them with children.
 * Also renders the container, so it never needs to be placed by hand.
 *
 * @param children - The child nodes that can show toasts
 */
export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  // A ref, not state: the counter is internal, and changing it shouldn't cause a re-render
  const nextId = useRef(0);

  const addToast = useCallback((message: string, variant: ToastVariant) => {
    const id = nextId.current++;
    setToasts(current => [...current, { id, message, variant }].slice(-MAX_TOASTS));
  }, []);

  const dismissToast = useCallback((id: number) => {
    setToasts(current => current.filter(t => t.id !== id));
  }, []);

  // Memoised so consumers don't re-render every time the list of toasts changes
  const api = useMemo<ToastApi>(() => ({
    success: (message) => addToast(message, 'success'),
    error: (message) => addToast(message, 'error'),
    info: (message) => addToast(message, 'info'),
  }), [addToast]);

  return (
    <ToastContext.Provider value={api}>
      {/* Pass the context to child nodes */}
      {children}
      <ToastContainer toasts={toasts} onDismiss={dismissToast} />
    </ToastContext.Provider>
  );
}
