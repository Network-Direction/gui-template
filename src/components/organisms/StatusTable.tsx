/**
 * Organism
 * A table used to display status information, such as recent activity or events.
 * Uses the ActivityRow molecule to render each row of the table.
 * @exports StatusTableProps
 * @exports StatusTable
 */

import './StatusTable.css';

import { type ActivityRowProps } from '../molecules/ActivityRow.tsx';
import { ActivityRow } from '../molecules/ActivityRow.tsx';

export interface StatusTableProps {
  /** The title of the table */
  title: string;
  /** An array of rows to display in the table */
  rows: ActivityRowProps[];
}


/**
 * A status table displaying recent activity or events.
 * Each row shows event name, time, and status.
 * 
 * @param title - The title of the table
 * @param rows - An array of rows to display in the table
 * @param rows[].event - The event name
 * @param rows[].time - The time of the event
 * @param rows[].status - The status badge to display
 * @param rows[].status[].type - The type of the badge (success, warning, danger)
 * @param rows[].status[].label - The label for the badge
 */
export function StatusTable({ title, rows }: StatusTableProps) {
  return (
    <section>
      <h2>{title}</h2>
      
      <div className="table-wrap">
        <table className="table">
          <thead>
            <tr>
              <th>Event</th>
              <th>Time</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row, index) => (
                <ActivityRow key={index} {...row} />
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
