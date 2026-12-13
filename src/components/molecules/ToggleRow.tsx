/**
 * Molecule
 * A checkbox used for settings
 * @exports ToggleRow
 */

import './ToggleRow.css'

export interface ToggleRowProps {
    label?: string;
    description: string;
    defaultState?: 'on' | 'off';
}


/**
 * A checkbox in a row, used for settings
 * 
 * @param props.label - (optional) The label to place above the row
 * @param props.description - A description to place beside the checkbox
 * @param props.defaultState - The default state for the checkbox
 */
export function ToggleRow ({ label, description, defaultState = 'on'}: ToggleRowProps) {
    return (
        <div className="setting-row">
            <div>
                {label && <strong>{label}</strong>}
                <p className="text-muted">{description}</p>
            </div>
            <input type="checkbox" aria-label={label} defaultChecked={defaultState === 'on'}/>
        </div>
    );
}
