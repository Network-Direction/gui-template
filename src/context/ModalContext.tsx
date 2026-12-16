/**
 * @fileoverview Provider for the modal pop up.
 * @exports ModalProvider
 */


import { useState, useCallback, useMemo, type ReactNode } from 'react';
import { ModalContext, type ModalApi, type ModalItem, type ConfirmOptions } from './modalContextObjects';
import { Modal } from '../components/molecules/Modal';


/**
 * To provider for displaying modals on any page that needs one
 * @param children - The child components or pages
 */
export function ModalProvider({ children }: { children: ReactNode }) {
  /* An array of modal items, or an empty array when nothing is showing.
     This prevents a problem where multiple modals spawn, when there should only be one.
     This would mean that the first promise would not be resolved, as it would be overwritten.
     Having an array means nothing gets over written, so all promises can be resolved correctly.
  */
  const [queue, setQueue] = useState<ModalItem[]>([]);
  const modal = queue[0];   // This is the modal currently on screen

  // The promise: This will not resolve until the user clicks something, or presses escape
  const confirm = useCallback((options: ConfirmOptions) => {
    // Saves the resolve, so the modal can answer later
    return new Promise<boolean>(resolve => {
      setQueue(q => [...q, { ...options, resolve }]);
    });
  }, []);

  // Resolve: The answer from the promise when an action is reported
  const handleDismiss = (confirmed: boolean) => {
    // The await finishes with true or false
    modal?.resolve(confirmed);

    // Finally, remove the modal from the screen
    setQueue(q => q.slice(1));
  };

  // Memoised so consumers don't re-render when the modal state changes
  const api = useMemo<ModalApi>(() => ({ confirm }), [confirm]);

  // Generate a random ID, so each modal is unique
  const id = crypto.randomUUID()

  return (
    <ModalContext.Provider value={api}>
      {/* Pass the context to child nodes */}
      {children}
      {modal && (
        <Modal
          key={id}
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
