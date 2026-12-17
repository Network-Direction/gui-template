/**
 * @fileoverview Molecule. A checkbox used for settings.
 * @exports ToggleRowProps
 * @exports ToggleRow
 */

import "./ToggleRow.css";

export interface ToggleRowProps {
  /** The label to place above the row */
  label: string;
  /** A description to place beside the checkbox */
  description: string;
  /** The default state for the checkbox */
  defaultState?: "on" | "off";
}

/**
 * A checkbox in a row, used for settings
 *
 * @param label - The label to place above the row
 * @param description - A description to place beside the checkbox
 * @param defaultState - The default state for the checkbox
 */
export function ToggleRow({
  label,
  description,
  defaultState = "on",
}: ToggleRowProps) {
  return (
    <label className="setting-row">
      <span className="setting-row-text">
        <strong>{label}</strong>
        <span className="text-muted">{description}</span>
      </span>
      <input
        type="checkbox"
        /* Lint: Form label must have accessible text */
        aria-label={label ? label : description}
        name={label ? label : "Check Box"}
        defaultChecked={defaultState === "on"}
      />
    </label>
  );
}
