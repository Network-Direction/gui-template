/**
 * @fileoverview SubmitTemplate
 * Creates a form within a card, and a number of text fields
 * Used with cases such as a login screen
 */

import { TextField, type TextFieldProps } from "../molecules/TextField";

type AuthTemplateProps = {
  title: string;
  description?: string;
  textFields: TextFieldProps[];
  submitLabel: string;
  cancelLabel?: string;
}


/**
 * Template function for a page with a single form, such as a login or register form
 * Displays the form in a neat card.
 * 
 * @param title - The title, placed within the card
 * @param description - The text placed just under the title
 * @param textFields - An array of fields to be placed in the form
 * @param submitLabel - The label on the submit button
 * @param cancelLabel - The label on the cancel button
 */
export function SubmitTemplate({ title, description, textFields, submitLabel, cancelLabel }: AuthTemplateProps) {
  return (
    <div className="page-center">
      <form className="card auth-card" onSubmit={(e) => e.preventDefault()}>
        <h1>{title}</h1>
        {description && <p className="text-muted">{description}</p>}

        {/* Data driven fields, so each page can create a variable number of them */}
        {textFields.map((field) => (
          <TextField key={field.usage} {...field} />
        ))}

        <div className="stack">
          <hr></hr>
          <button className="btn btn-block" type="submit">{submitLabel}</button>

          {/* Cancel button is optional for forms like logins */}
          {cancelLabel && 
            <button className="btn btn-block btn-danger" type="button">
              {cancelLabel}
            </button>
          }
        </div>
      </form>
    </div>
  );
}
