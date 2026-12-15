/**
 * Molecule
 * Save and cancel buttons, used in forms
 * @exports FormButtons
 */

import './FormButtons.css';
import { useModal } from '../../hooks/useModal';


/**
 * Save and cancel buttons for a form
 */
export function FormButtons() {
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
    <div className="button-form">
      <button className="btn" type="submit">Save changes</button>
      <button
        className="btn btn-secondary btn-danger"
        type="button" onClick={handleCancel}
      >
        Cancel
      </button>
    </div>
  )
}
