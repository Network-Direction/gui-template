/**
 * Atom
 * Cancel button
 * @exports CancelButton
 */


import './FormButtons.css';
import { useModal } from '../../hooks/useModal';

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
      title: 'Discard changes?',
      message: 'Any unsaved changes will be lost.',
      confirmLabel: 'Discard',
      cancelLabel: 'Keep editing',
      variant: 'danger',
    });

    if (confirmed) {
      /* Real cancel code will go here.
        This could be to reset the form, redirect to another page, etc */
    }
  };

  return (
    <button
      className="btn btn-secondary btn-danger"
      type="button" onClick={handleCancel}
    >
      {buttonLabel}
    </button>
  );
};
