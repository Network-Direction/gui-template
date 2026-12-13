/**
 * Molecule
 * A reusable status card.
 * @exports StatusCard
 */

import './StatusCard.css';

import '../../styles/styles.css';
import { Badge, type BadgeProps } from '../atoms/Badge.tsx';

export interface StatusCardProps {
    title: string;
    description?: string;
    badge?: BadgeProps;
}


/**
 * A reusable status card.
 * 
 * @param props.title - The title of the status card.
 * @param props.description - An optional description of the status card.
 * @param props.badge - An optional badge to display on the status card.
 */
export function StatusCard({ title, description, badge }: StatusCardProps) {
    return (
        <div className="card">
            <span className="card-label">{title}</span>
            <p className="card-value">{description}</p>
            {badge && <Badge {...badge} />}
        </div>
    );
};
