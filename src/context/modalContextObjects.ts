/**
 * @fileoverview Objects used to manage modal popups
 * These objects are kept separate from the provider, so fast refresh (in Vite) continues to work
 * @exports ModalVariant
 * @exports ConfirmOptions
 * @exports ModalItem
 * @exports ModalApi
 */

import { createContext } from "react";


export type ModalVariant = 'default' | 'danger';

/**
 * Options that appear in the modal
 * Some are optional, so the provider can supply defaults
 */
export interface ConfirmOptions {
  title: string;
  message: string;
  confirmLabel?: string;
  cancelLabel?: string;
  variant?: ModalVariant;
}


/**
 * The modal on the screen: Includes options, and a function to send the answer back
 * 'resolve' tells the provider how to handle the user's choice.
 * Only one modal is visible at a time, so no ID is needed.
 */
export interface ModalItem extends ConfirmOptions {
  resolve: (confirmed: boolean) => void;
}

// The functions components call. Resolves to true if confirmed, or false if cancelled or closed.
export interface ModalApi {
  confirm: (options: ConfirmOptions) => Promise<boolean>;
}

// This context only holds the functions from before
export const ModalContext = createContext<ModalApi | null>(null);
