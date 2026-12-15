/**
 * Organism
 * A grid of status cards
 * @exports StatusGridProps
 * @exports StatusGrid
 */

import './StatusGrid.css';
import { StatusCard, type StatusCardProps } from "../molecules/StatusCard";

export interface StatusGridProps {
  statusCards: StatusCardProps[];
}


/**
 * A simple grid to contain small status cards.
 * See the `StatusCard.tsx` molecule
 * 
 * @param statusCards - A list of StatusCardProps from the StatusCard molecule
 */
export function StatusGrid({ statusCards }: StatusGridProps) {
  return (
    <section className="grid">
      { statusCards.map((card, index) => (
          <StatusCard key={`${index}-${card.title}`} {...card} />
      ))}
    </section>
  );
}
