/**
 * Molecule
 * A drop down field used in forms, such as in settings.
 * @exports DropDown
 */


export interface DropDownProps {
    label: string;
    usage: string;
    placeholder: string;
    options: string[];
}


/**
 * A dropdown item for a form or card.
 * 
 * @param props.label - The label to display above the dropdown
 * @param props.usage - The htmlFor value
 * @param props.placeholder - The default non-selectable value in the list
 * @param props.options - An array of strings to add as selectable options 
 */
export function DropDown({ label, usage, placeholder, options }: DropDownProps) {
    return (
        <div className="field">
            <label htmlFor={usage}>{label}</label>
            <select id={usage} className="select" defaultValue="">
                <option value="" disabled>{placeholder}</option>
                {options.map((item) => (
                    <option>{item}</option>
                ))}
            </select>
        </div>
    )
}
