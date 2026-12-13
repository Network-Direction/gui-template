
/**
 * Atom
 * Badges, such as status indicators or labels, used to highlight information.
 * 
 * @exports Badge
 * @exports BadgeProps
 */

import './Badge.css'

export interface BadgeProps {
    type: 'success' | 'warning' | 'danger';
    label: string;
}


/**
 * A reusable badge component.
 * 
 * @param props.type - The type of the badge (success, warning, danger).
 * @param props.label - The label for the badge.
 */
export function Badge({ type, label }: BadgeProps) {
    return (
        <span className={`badge badge-${type}`}>
            {label}
        </span>
    );
};
