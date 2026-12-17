/**
 * Molecule
 * A reusable status card.
 * @exports StatusCardProps
 * @exports StatusCard
 */

import './StatusCard.css';

import '../../styles/styles.css';
import { Badge, type BadgeProps } from '../atoms/Badge.tsx';

export interface StatusCardProps {
  /** The title of the status card */
  title: string;
  /** The value to display in the card */
  value: string;
  /** An optional badge to display on the status card */
  badge?: BadgeProps;
}


/**
 * A reusable status card.
 * 
 * @param title - The title of the status card.
 * @param value - The value to display in the card.
 * @param badge - An optional badge to display on the status card.
 * @param badge[].type - The type of the badge (success, warning, danger)
 * @param badge[].label - The label for the badge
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
