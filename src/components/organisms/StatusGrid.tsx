/**
 * Organism
 * A grid of status cards
 * @exports StatusGrid
 */

import { StatusCard, type StatusCardProps } from "../molecules/StatusCard"

export interface StatusGridProps {
  statusCards: StatusCardProps[];
}

export function StatusGrid({ statusCards }: StatusGridProps) {
  return (
    <section className="grid">
      { statusCards.map((card, index) => (
          <StatusCard key={`${index}-${card.title}`} {...card} />
      ))}
    </section>
  );
}
