/**
 * @fileoverview FormTemplate
 * Creates a page with a form, such as for a settings page
 * @exports FormTemplate
 */

import type { SubmitEvent } from "react";
import { useToast } from "../../hooks/useToast";
import { PageHeader } from "../atoms/PageHeader";
import { TextField, type TextFieldProps } from "../molecules/TextField";
import { DropDown, type DropDownProps } from "../molecules/DropDown";
import { ToggleRow, type ToggleRowProps } from "../molecules/ToggleRow";
import { FormButtons } from "../molecules/FormButtons.tsx";

// Lets props be used as a discriminated union
type FieldConfig =
  | (TextFieldProps & { kind: "text" })
  | (DropDownProps & { kind: "dropdown" })
  | (ToggleRowProps & { kind: "toggle" });

// Allow multiple cards
type CardConfig = {
  /** Optional heading shown at the top of the card */
  subheading?: string;
  /** The fields to render inside the card */
  fields: FieldConfig[];
};

interface FormTemplateProps {
  /** The title of the page */
  title: string;
  /** The description to add below the title */
  description: string;
  /** Details for each card */
  cards: CardConfig[];
}

/**
 * A template for a page containing more complex forms.
 * This contains fields of different types.
 * Suitable for a configuration or settings page.
 *
 * @param title - The title of the page
 * @param description - The description to add below the title
 * @param cards - Details for each card
 * @param cards[].subheading - Option headisn shown at the top of the card
 * @param cards[].fields - Fields in the card. Each has a `kind`, which can be "text", "dropdown", or "toggle"
 */
export function FormTemplate({ title, description, cards }: FormTemplateProps) {
  // Hooks must be called at the top of the component, not inside the handler
  const toast = useToast();

  const handleSubmit = (e: SubmitEvent<HTMLFormElement>) => {
    // Stop the browser's default full-page form submit
    e.preventDefault();

    /**
     * @todo Replace with the real save, and call toast.error() if it fails
     */
    toast.success("Changes saved");
  };

  return (
    <div className="page stack">
      <PageHeader title={title} description={description} />

      {/* One form for the whole page, so Save submits every card's fields */}
      <form className="stack" onSubmit={handleSubmit}>
        {cards.map((card, cardIndex) => (
          <section
            key={
              card.subheading
                ? `card-${card.subheading}${cardIndex}`
                : `card-${card.subheading}`
            }
            className="card"
          >
            {card.subheading && <h2>{card.subheading}</h2>}

            {card.fields.map((field, index) => {
              switch (field.kind) {
                case "text":
                  return <TextField key={field.usage} {...field} />;
                case "dropdown":
                  return <DropDown key={field.usage} {...field} />;
                case "toggle":
                  return <ToggleRow key={`toggle-${index}`} {...field} />;
              }
            })}
          </section>
        ))}

        {/* Page-level buttons, shown once after the last card */}
        <FormButtons />
      </form>
    </div>
  );
}
