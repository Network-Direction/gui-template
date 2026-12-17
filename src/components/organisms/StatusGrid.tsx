/**
 * @fileoverview Organism. A grid of status cards.
 * @exports StatusGridProps
 * @exports StatusGrid
 */

import "./StatusGrid.css";
import { StatusCard, type StatusCardProps } from "../molecules/StatusCard";

export interface StatusGridProps {
  /** Details to add into status cards */
  statusCards: StatusCardProps[];
}

/**
 * A simple grid to contain small status cards.
 * See the `StatusCard.tsx` molecule
 * 
 * @param statusCards - Details to add into status cards
 * @param statusCards[].title - The title of the status card
 * @param statusCards[].value - The value to display in the card
 * @param statusCards[].badge - An optional badge to display on the status card
 * @param statusCards[].badge.type - The type of the badge (success, warning, danger)
 * @param statusCards[].badge.label - The label for the badge

 */
export function StatusGrid({ statusCards }: StatusGridProps) {
  return (
    <section className="grid">
      {statusCards.map((card, index) => (
        <StatusCard key={`${index}-${card.title}`} {...card} />
      ))}
    </section>
  );
}
