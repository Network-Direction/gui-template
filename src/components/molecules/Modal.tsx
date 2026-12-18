/**
 * @fileoverview Molecule. A confirmation dialog, built on the native <dialog> element.
 * Opened with useModal(), not rendered directly.
 * @exports Modal
 */

import { useRef, useLayoutEffect, useId } from "react";
import type {
  ModalVariant,
  ConfirmOptions,
} from "../../context/modalContextObjects";

import "./Modal.css";

// Icons for each variant
import type { IconType } from "react-icons";
import { FaCircleQuestion, FaCircleExclamation } from "react-icons/fa6";

interface ModalProps extends ConfirmOptions {
  /** The function to dismiss the modal */
  onDismiss: (confirmed: boolean) => void;
}

const ICONS: Record<ModalVariant, IconType> = {
  default: FaCircleQuestion,
  danger: FaCircleExclamation,
};

/**
 * A modal. User can confirm, cancel, or dismiss
 *
 * @param title - The title of the modal
 * @param message - The helpful message on the modal
 * @param confirmLabel - The label on the confirm button
 * @param cancelLabel - The label on the cancel button
 * @param variant - Whether this is a 'default' or 'danger' style modal
 * @param onDismiss - The function to dismiss the modal
 */
export function Modal({
  title,
  message,
  confirmLabel = "Confirm",
  cancelLabel = "Cancel",
  variant = "default",
  onDismiss,
}: ModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  /* Whether the current press started on the backdrop.
     A click fires on the element shared by the press and the release, so selecting the message
     and releasing over the backdrop would otherwise look like a backdrop click.
     A ref, not state: it is only read in the click handler, and changing it shouldn't re-render */
  const pressStartedOnBackdropRef = useRef<boolean>(false);

  /* A layout effect, not a regular effect, so the cleanup runs before React removes the dialog from the page.
     The browser only returns focus to the button that opened the modal if close() is called while the dialog
     is still on the page. A regular effect's cleanup runs after removal, so focus would be lost to <body> */
  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    dialog?.showModal();
    return () => dialog?.close();
  }, []);

  const Icon = ICONS[variant];

  return (
    // Backdrop click is a mouse-only convenience; keyboard users dismiss via Escape (onCancel) or the Cancel button
    // eslint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-noninteractive-element-interactions
    <dialog
      ref={dialogRef}
      className={`modal modal-${variant}`}
      aria-labelledby={titleId}
      onCancel={() => onDismiss(false)} // Escape key
      onPointerDown={(e) => {
        pressStartedOnBackdropRef.current = e.target === e.currentTarget;
      }}
      onClick={(e) => {
        // Click on backdrop: only when the press both started and ended there
        if (e.target === e.currentTarget && pressStartedOnBackdropRef.current) {
          onDismiss(false);
        }
      }}
    >
      <div className="modal-panel">
        <h2 className="modal-title" id={titleId}>
          <span className="modal-icon" aria-hidden="true">
            <Icon />
          </span>
          {title}
        </h2>
        <p className="modal-message">{message}</p>

        {/* Modal actions */}
        <div className="modal-actions">
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => onDismiss(false)}
          >
            {cancelLabel}
          </button>
          <button
            type="button"
            className={variant === "danger" ? "btn btn-danger" : "btn"}
            onClick={() => onDismiss(true)}
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </dialog>
  );
}
