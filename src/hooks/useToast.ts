/**
 * @fileoverview A custom React hook to manage toast popups
 * @exports useToast
 */


import { useContext } from 'react';

// Import context
import { ToastContext } from '../context/toastContextObject';


/**
 * A custom React hook to handle toast popups.
 * This is a wrapper for ToastContext.
 * 
 * @returns the functions used to show a toast (success, error, info)
 */
export function useToast() {
  const ctx = useContext(ToastContext);

  // Throw an error if this function is used outside a ToastProvider
  if (!ctx) throw new Error('useToast must be used inside a ToastProvider');
  
  return ctx;
}
