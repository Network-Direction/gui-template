/**
 * Molecule
 * A text field used in forms, such as login forms.
 * @exports TextField
 */

import './TextField.css'

export interface TextFieldProps {
  label: string;
  usage: string;
  type?: string;
  placeholder?: string;
}


/**
 * A text field, used in a form, such as a login.
 * 
 * @param props.label - The label for the text field, and the id for the input element.
 * @param props.usage - The htmlFor value.
 * @param props.type - The value of the input field and type, such as 'username' or 'password'.
 * @param props.placeholder - The placeholder text for the input field.
 * 
 * @returns A text field component.
 */
export function TextField({ label, usage, type = "text", placeholder }: TextFieldProps) {
  return (
    <div className="field">
        <label htmlFor={usage}>{label}</label>
        <input className="input" id={label} type={type} autoComplete={placeholder}/>
    </div>
  )
}
