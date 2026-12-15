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
    value: string;
    badge?: BadgeProps;
}


/**
 * A reusable status card.
 * 
 * @param title - The title of the status card.
 * @param value - The value to display in the card.
 * @param badge - An optional badge to display on the status card.
 */
export function StatusCard({ title, value, badge }: StatusCardProps) {
  return (
    <div className="card">
      <span className="card-label">{title}</span>
      <p className="card-value">{value}</p>
      {badge && <Badge {...badge} />}
    </div>
  );
};
