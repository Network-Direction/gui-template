/**
 * @fileoverview A custom React hook to manage modals
 * @exports useModal
 */


import { useContext } from 'react';

// Import context
import { ModalContext } from '../context/modalContextObjects';


/**
 * A custom React hook to handle modals.
 * This is a wrapper for ModalContext.
 * 
 * @returns the functions used to show a Modal
 */
export function useModal() {
  const ctx = useContext(ModalContext);

  // Throw an error if this function is used outside a ModalProvider
  if (!ctx) throw new Error('useModal must be used inside a ModalProvider');
  
  return ctx;
}
