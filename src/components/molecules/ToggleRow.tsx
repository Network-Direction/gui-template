/**
 * Molecule
 * A checkbox used for settings
 * @exports ToggleRow
 */

import './ToggleRow.css';

export interface ToggleRowProps {
    label?: string;
    description: string;
    defaultState?: 'on' | 'off';
}


/**
 * A checkbox in a row, used for settings
 * 
 * @param label - (optional) The label to place above the row
 * @param description - A description to place beside the checkbox
 * @param defaultState - The default state for the checkbox
 */
export function ToggleRow ({ label, description, defaultState = 'on'}: ToggleRowProps) {
    return (
        <div className="setting-row">
            <div>
                {
                  label && 
                    <label>
                      <strong>{label}</strong>
                    </label>
                }
                <p className="text-muted">{description}</p>
            </div>
            <input
              type="checkbox" aria-label={label ? label : "Check Box"} name={label ? label : "Check Box"}
              defaultChecked={defaultState === 'on'}
            />
        </div>
    );
}
