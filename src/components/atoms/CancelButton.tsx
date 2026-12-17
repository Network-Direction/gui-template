/**
 * @fileoverview Atom. A cancel button that asks for confirmation before discarding changes.
 * @exports CancelButton
 */

import { useModal } from "../../hooks/useModal";

interface CancelButtonProps {
  /** The label to place on the cancel button */
  buttonLabel: string;
}

/**
 * A reusable cancel button.
 *
 * @param buttonLabel - The label to place on the cancel button
 */
export function CancelButton({ buttonLabel }: CancelButtonProps) {
  const modal = useModal();

  const handleCancel = async () => {
    const confirmed = await modal.confirm({
      title: "Discard changes?",
      message: "Any unsaved changes will be lost.",
      confirmLabel: "Discard",
      cancelLabel: "Keep editing",
      variant: "danger",
    });

    if (confirmed) {
      /**
       * @todo Add the real cancel behaviour, such as resetting the form or
       * redirecting to another page
       */
    }
  };

  return (
    <button
      className="btn btn-secondary btn-danger"
      type="button"
      onClick={handleCancel}
    >
      {buttonLabel}
    </button>
  );
}
