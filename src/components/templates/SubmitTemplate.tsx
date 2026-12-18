/**
 * @fileoverview Template. Creates a form within a card, and a number of text fields.
 * Used with cases such as a login screen.
 * @exports SubmitTemplate
 */

import { TextField, type TextFieldProps } from "../molecules/TextField";

interface SubmitTemplateProps {
  /** The title, placed within the card */
  title: string;
  /** Optional text to place under the title */
  description?: string;
  /** An array of fields to be placed in the form */
  textFields: TextFieldProps[];
  /** The label on the submit button */
  submitLabel: string;
  /** The label on the cancel button */
  cancelLabel?: string;
}

/**
 * Template function for a page with a single form, such as a login or register form
 * Displays the form in a neat card.
 *
 * @param title - The title, placed within the card
 * @param description - The text placed just under the title
 * @param textFields - An array of fields to be placed in the form
 * @param textFields[].label - The label text for the text field
 * @param textFields[].name - The id of the input, and the label's `htmlFor` value
 * @param textFields[].type - The value of the input field's type (such as 'text' or 'password')
 * @param textFields[].placeholder - Hint text shown inside the empty input
 * @param textFields[].autoComplete - What the browser may autofill, such as 'username' or 'current-password'
 * @param submitLabel - The label on the submit button
 * @param cancelLabel - The label on the cancel button
 */
export function SubmitTemplate({
  title,
  description,
  textFields,
  submitLabel,
  cancelLabel,
}: SubmitTemplateProps) {
  return (
    <div className="page-center">
      <title>{title}</title>
      <form className="card auth-card" onSubmit={(e) => e.preventDefault()}>
        <h1>{title}</h1>
        {description && <p className="text-muted">{description}</p>}

        {/* Data driven fields, so each page can create a variable number of them */}
        {textFields.map((field) => (
          <TextField key={field.name} {...field} />
        ))}

        <div className="stack">
          <hr></hr>
          <button className="btn btn-block" type="submit">
            {submitLabel}
          </button>

          {/* Cancel button is optional for forms like logins */}
          {cancelLabel && (
            <button className="btn btn-block btn-danger" type="button">
              {cancelLabel}
            </button>
          )}
        </div>
      </form>
    </div>
  );
}
