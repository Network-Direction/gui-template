/**
 * @fileoverview Provider for the modal pop up.
 * @exports ModalProvider
 */

import { useState, useRef, type ReactNode } from "react";
import {
  ModalContext,
  type ModalApi,
  type ModalItem,
  type ConfirmOptions,
} from "./modalContextObjects";
import { Modal } from "../components/molecules/Modal";

/**
 * The provider for displaying modals on any page that needs one
 * @param children - The child components or pages
 */
export function ModalProvider({ children }: { children: ReactNode }) {
  /* An array of modal items, or an empty array when nothing is showing.
     This prevents a problem where multiple modals spawn, when there should only be one.
     This would mean that the first promise would not be resolved, as it would be overwritten.
     Having an array means nothing gets overwritten, so all promises can be resolved correctly.
  */
  const [queue, setQueue] = useState<ModalItem[]>([]);
  const modal = queue.at(0); // This is the modal currently on screen
  const nextId = useRef<number>(0); // A counter for modal IDs

  // The promise: This will not resolve until the user clicks something, or presses escape
  const confirm = (options: ConfirmOptions) => {
    // Saves the resolve, so the modal can answer later
    return new Promise<boolean>((resolve) => {
      setQueue((q) => [...q, { ...options, id: nextId.current++, resolve }]);
    });
  };

  // Resolve: The answer from the promise when an action is reported
  const handleDismiss = (confirmed: boolean) => {
    if (!modal) return; // Return if there is no modal on screen

    // The await finishes with true or false
    modal.resolve(confirmed);

    // Finally, remove the modal from the screen
    const closingId = modal.id;
    setQueue((q) => q.filter((item) => item.id !== closingId));
  };

  const api: ModalApi = { confirm };

  return (
    <ModalContext.Provider value={api}>
      {/* Pass the context to child nodes */}
      {children}
      {modal && (
        <Modal
          key={modal.id}
          title={modal.title}
          message={modal.message}
          confirmLabel={modal.confirmLabel}
          cancelLabel={modal.cancelLabel}
          variant={modal.variant}
          onDismiss={handleDismiss}
        />
      )}
    </ModalContext.Provider>
  );
}
