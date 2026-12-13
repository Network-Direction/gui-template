/**
 * Molecule
 * Rows in a table used to display status, such as recent activity or events.
 * Uses the Badge atom to display status information.
 * @exports ActivityRow
 */

import { Badge, type BadgeProps } from '../atoms/Badge.tsx';

export interface ActivityRowProps {
    event: string;
    time: string;
    status: BadgeProps;
}


/**
 * Rows in an activity table, displaying event information and status.
 * 
 * @param props.event - The event name.
 * @param props.time - The time of the event.
 * @param props.status - The status badge to display (type and label).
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
