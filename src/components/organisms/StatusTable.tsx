/**
 * Organism
 * A table used to display status information, such as recent activity or events.
 * Uses the ActivityRow molecule to render each row of the table.
 * @exports StatusTable
 */

import './StatusTable.css';

import { type ActivityRowProps } from '../molecules/ActivityRow.tsx';
import { ActivityRow } from '../molecules/ActivityRow.tsx';

export interface StatusTableProps {
    rows: ActivityRowProps[];
}


/**
 * A status table displaying recent activity or events.
 * Each row shows event name, time, and status.
 * 
 * @param props.rows - An array of rows to display in the table, each containing event, time, and status information.
 */
export function StatusTable({ rows }: StatusTableProps) {
    return (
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
    );
}
