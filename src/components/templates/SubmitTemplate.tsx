/**
 * @fileoverview Template. Creates a form within a card, and a number of text fields.
 * Used with cases such as a login screen.
 * @exports SubmitTemplate
 */

import type { SubmitEvent } from "react";
import { useLocation, useNavigate } from "react-router";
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
  /** The label on the cancel button, which goes back to the previous page. No cancel button if omitted */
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
 * @param cancelLabel - The label on the cancel button, which goes back to the previous page. No cancel button if omitted
 */
export function SubmitTemplate({
  title,
  description,
  textFields,
  submitLabel,
  cancelLabel,
}: SubmitTemplateProps) {
  // Hooks must be called at the top of the component, not inside the handlers
  const navigate = useNavigate();
  const location = useLocation();

  const handleSubmit = (e: SubmitEvent<HTMLFormElement>) => {
    // Stop the browser's default full-page form submit
    e.preventDefault();

    /**
     * @todo Send the form's values, such as to a login API, and show a toast if it fails
     */
  };

  /**
   * Leaves the form, going back to the previous page.
   * If the form was the first page opened (such as from a bookmark), there's no page in the app to go back to, so go home instead.
   */
  const handleCancel = () => {
    // React Router gives the first page of a visit the key 'default'
    if (location.key === "default") {
      navigate("/");
    } else {
      navigate(-1);
    }
  };

  return (
    <div className="page-center">
      <title>{title}</title>
      <form className="card auth-card" onSubmit={handleSubmit}>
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
            <button
              className="btn btn-block btn-danger"
              type="button"
              onClick={handleCancel}
            >
              {cancelLabel}
            </button>
          )}
        </div>
      </form>
    </div>
  );
}
