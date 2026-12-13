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

      {/* <StatusCard title="Status" description="Online" badge={{ type: 'success', label: 'Healthy' }} />
      <StatusCard title="Uptime" description="12d 4h" badge={{ type: 'success', label: 'Stable' }} />
      <StatusCard title="Alerts" description="2" badge={{ type: 'warning', label: 'Needs attention' }} /> */}
    </section>
  );
}
