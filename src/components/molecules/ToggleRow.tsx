/**
 * @fileoverview Molecule. A checkbox used for settings.
 * @exports ToggleRowProps
 * @exports ToggleRow
 */

import { useId } from "react";

import "./ToggleRow.css";

export interface ToggleRowProps {
  /** The label to place above the row */
  label: string;
  /** The checkbox's name, used as its key when the form is submitted. Keep it unique on a page */
  name: string;
  /** A description to place beside the checkbox */
  description: string;
  /** The default state for the checkbox */
  defaultState?: "on" | "off";
}

/**
 * A checkbox in a row, used for settings
 *
 * @param label - The label to place above the row
 * @param name - The checkbox's name, used as its key when the form is submitted
 * @param description - A description to place beside the checkbox
 * @param defaultState - The default state for the checkbox
 */
export function ToggleRow({
  label,
  name,
  description,
  defaultState = "on",
}: ToggleRowProps) {
  // Unique ids, so the checkbox can point at its label and description
  const labelId = useId();
  const descriptionId = useId();

  return (
    // The whole row is the label, so clicking anywhere on it toggles the checkbox
    <label className="setting-row">
      <span className="setting-row-text">
        <strong id={labelId}>{label}</strong>
        <span id={descriptionId} className="text-muted">
          {description}
        </span>
      </span>
      <input
        type="checkbox"
        name={name}
        /* The row label wraps the description too, so screen readers would read both as the name.
           Pointing at each part separately reads the label as the name, then the description */
        aria-labelledby={labelId}
        aria-describedby={descriptionId}
        defaultChecked={defaultState === "on"}
      />
    </label>
  );
}
