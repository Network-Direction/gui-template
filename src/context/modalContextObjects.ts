/**
 * @fileoverview Objects used to manage modal popups.
 * These objects are kept separate from the provider, so fast refresh (in Vite) continues to work.
 * @exports ModalVariant
 * @exports ConfirmOptions
 * @exports ModalItem
 * @exports ModalApi
 * @exports ModalContext
 */

import { createContext } from "react";

/** The type of modal ('default' or 'danger') */
export type ModalVariant = "default" | "danger";

/**
 * Options that appear in the modal
 * Some are optional, so the modal component can supply defaults
 */
export interface ConfirmOptions {
  /** The title of the modal */
  title: string;
  /** The helpful message on the modal */
  message: string;
  /** The label on the confirm button */
  confirmLabel?: string;
  /** The label on the cancel button */
  cancelLabel?: string;
  /** Whether this is a 'default' or 'danger' style modal */
  variant?: ModalVariant;
}

export interface ModalItem extends ConfirmOptions {
  /** A function that tells the provider how to handle the user's choice */
  resolve: (confirmed: boolean) => void;
  /** The Id for the modal */
  id: number;
}

export interface ModalApi {
  /** The functions components call. Resolves to true if confirmed, or false if cancelled or closed. */
  confirm: (options: ConfirmOptions) => Promise<boolean>;
}

// This context only holds the functions from before
export const ModalContext = createContext<ModalApi | null>(null);
