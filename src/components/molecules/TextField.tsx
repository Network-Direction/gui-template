/**
 * Molecule
 * A text field used in forms, such as login forms.
 * @exports TextField
 */

import './TextField.css';

export interface TextFieldProps {
  label: string;
  usage: string;
  type?: string;
  placeholder?: string;
  autoComplete?: string;
}


/**
 * A text field, used in a form, such as a login.
 * 
 * @param label - The label text for the text field.
 * @param usage - The input's id, and the label's htmlFor value, so they are linked.
 * @param type - The value of the input field and type, such as 'text' or 'password'.
 * @param placeholder - Hint text shown inside the empty input.
 * @param autoComplete - What the browser may autofill, such as 'username' or 'current-password'.
 */
export function TextField({ label, usage, type = "text", placeholder, autoComplete }: TextFieldProps) {
  return (
    <div className="field">
        <label htmlFor={usage}>{label}</label>
        <input
          className="input" id={usage} type={type} name={usage}
          placeholder={placeholder} autoComplete={autoComplete}
        />
    </div>
  )
}
