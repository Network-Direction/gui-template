/**
 * @fileoverview FormTemplate
 * Creates a page with a form, such as for a settings page
 */

import { PageHeader } from "../atoms/PageHeader";
import { TextField, type TextFieldProps } from "../molecules/TextField";
import { DropDown, type DropDownProps } from "../molecules/DropDown";
import { ToggleRow, type ToggleRowProps } from "../molecules/ToggleRow";
import { FormButtons } from '../molecules/FormButtons.tsx';


// New type, so components can be used as a discriminated union (select-case later on)
type FieldConfig = 
  | (TextFieldProps & { kind: "text" })
  | (DropDownProps & { kind: "dropdown" })
  | (ToggleRowProps & { kind: "toggle" });

export interface FormTemplateProps {
  title: string;
  description: string;
  subheading?: string;
  fields: FieldConfig[]
}


/**
 * A template for a page containing a more complex form within a card.
 * This contains fields of different types.
 * Suitable for a configuration or settings page.
 * 
 * @param title - The title of the page
 * @param description - The description to add below the title
 * @param subheading - A smaller heading on the form
 * @param fields - An array of fields to add (text, dropdown, checkbox)
 */
export function FormTemplate({ title, description, subheading, fields }: FormTemplateProps) {
  return (
    <div className="page stack">
      <PageHeader title={title} description={description}/>

      <form className="card" onSubmit={(e) => e.preventDefault()}>
        {subheading && <h2>{subheading}</h2>}

        {fields.map((field, index) => {
          switch (field.kind) {
            case "text": return <TextField key={field.usage} {...field} />;
            case "dropdown": return <DropDown key={field.usage} {...field} />;
            case "toggle": return <ToggleRow key={`toggle-${index}`} {...field} />;
          }
        })}

        <FormButtons/>
      </form>
    </div>
  );
}
