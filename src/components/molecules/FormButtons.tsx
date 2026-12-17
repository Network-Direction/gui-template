/**
 * @fileoverview Molecule. Save and cancel buttons, used in forms.
 * @exports FormButtons
 */

import "./FormButtons.css";
import { CancelButton } from "../atoms/CancelButton";

/**
 * Save and cancel buttons for a form
 */
export function FormButtons() {
  return (
    <div className="button-form">
      <button className="btn" type="submit">
        Save changes
      </button>
      <CancelButton buttonLabel="Cancel" />
    </div>
  );
}
