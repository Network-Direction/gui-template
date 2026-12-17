/**
 * @fileoverview Molecule. A text field used in forms, such as login forms.
 * @exports TextFieldProps
 * @exports TextField
 */

import "./TextField.css";

export interface TextFieldProps {
  /** The label text for the text field */
  label: string;
  /** The id of the input, and the label's `htmlFor` value */
  name: string;
  /** The value of the input field's type (such as 'text' or 'password') */
  type?: string;
  /** Hint text shown inside the empty input */
  placeholder?: string;
  /** What the browser may autofill, such as 'username' or 'current-password' */
  autoComplete?: string;
}

/**
 * A text field, used in a form, such as a login.
 *
 * @param label - The label text for the text field.
 * @param name - The input's id, and the label's htmlFor value, so they are linked.
 * @param type - The value of the input field's type, such as 'text' or 'password'.
 * @param placeholder - Hint text shown inside the empty input.
 * @param autoComplete - What the browser may autofill, such as 'username' or 'current-password'.
 */
export function TextField({
  label,
  name,
  type = "text",
  placeholder,
  autoComplete,
}: TextFieldProps) {
  return (
    <div className="field">
      <label htmlFor={name}>{label}</label>
      <input
        className="input"
        id={name}
        type={type}
        name={name}
        placeholder={placeholder}
        autoComplete={autoComplete}
      />
    </div>
  );
}
