
/**
 * Atom
 * Badges, such as status indicators or labels, used to highlight information.
 * 
 * @exports BadgeProps
 * @exports Badge
 */

import './Badge.css';

export interface BadgeProps {
  /** The type of the badge (success, warning, danger) */
  type: 'success' | 'warning' | 'danger';
  /** The label for the badge */
  label: string;
}


/**
 * A reusable badge component.
 * 
 * @param type - The type of the badge (success, warning, danger).
 * @param label - The label for the badge.
 */
export function Badge({ type, label }: BadgeProps) {
  return (
    <span className={`badge badge-${type}`}>
      {label}
    </span>
  );
};
