/**
 * Molecule
 * A checkbox used for settings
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
      <div>
        <strong>{label}</strong>
        <p className="text-muted">{description}</p>
      </div>
      <input
        type="checkbox"
        aria-label={label ? label : "Check Box"}
        name={label ? label : "Check Box"}
        defaultChecked={defaultState === "on"}
      />
    </label>
  );
}
