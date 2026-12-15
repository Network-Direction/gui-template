/**
 * @fileoverview Provider for the modal pop up.
 * @exports ModalProvider
 */


import { useState, useCallback, useMemo, type ReactNode } from 'react';
import { ModalContext, type ModalApi, type ModalItem, type ConfirmOptions } from './modalContextObjects';
import { Modal } from '../components/molecules/Modal';


export function ModalProvider({ children }: { children: ReactNode }) {
  const [modal, setModal] = useState<ModalItem | null>(null);

  // The promise: This will not resolve until the user clicks something, or presses escape
  const confirm = useCallback((options: ConfirmOptions) => {
    // Saves the resolve, so the modal can answer later
    return new Promise<boolean>(resolve => {
      setModal({ ...options, resolve });
    });
  }, []);

  // Resolve: The answer from the promise when an action is reported
  const handleDismiss = (confirmed: boolean) => {
    // The await finishes with true or false
    modal?.resolve(confirmed);

    // Finally, remove the modal from the screen
    setModal(null);
  };

  // Memoised so consumers don't re-render when the modal state changes
  const api = useMemo<ModalApi>(() => ({ confirm }), [confirm]);

  return (
    <ModalContext.Provider value={api}>
      {/* Pass the context to child nodes */}
      {children}
      {modal && (
        <Modal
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
