/**
 * @fileoverview Molecule. Rows in a table used to display status, such as recent activity or events.
 * Uses the Badge atom to display status information.
 * @exports ActivityRowProps
 * @exports ActivityRow
 */

import { Badge, type BadgeProps } from "../atoms/Badge";

export interface ActivityRowProps {
  /** The event name */
  event: string;
  /** The time of the event */
  time: string;
  /** The status badge to display (type and label) */
  status: BadgeProps;
}

/**
 * Rows in an activity table, displaying event information and status.
 *
 * @param event - The event name.
 * @param time - The time of the event.
 * @param status - The status badge to display (type and label).
 * @param status.type - The type of the badge (success, warning, danger)
 * @param status.label - The label for the badge
 */
export function ActivityRow({ event, time, status }: ActivityRowProps) {
  return (
    <tr>
      <td>{event}</td>
      <td>{time}</td>
      <td>
        <Badge {...status} />
      </td>
    </tr>
  );
}
