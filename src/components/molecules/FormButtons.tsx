/**
 * Molecule
 * Save and cancel buttons, used in forms
 * @exports FormButtons
 */

import './FormButtons.css'


/**
 * Save and cancel buttons for a form
 */
export function FormButtons() {
    return (
        <div className="button-form">
            <button className="btn" type="submit">Save changes</button>
            <button className="btn btn-secondary" type="button">Cancel</button>
        </div>
    )
}
