/**
 * @fileoverview The 'Home' page component
 * Dummy page with no functionality, used as a template.
 */

import './Home.css'

// Atoms
import { PageHeader } from '../atoms/PageHeader.tsx';
import { StatusCard } from '../molecules/StatusCard.tsx';

// Organisms
import { StatusTable } from '../organisms/StatusTable.tsx';


/**
 * The 'Home' template page.
 */
export function Home() {
  return (
    <div className="page stack">
      <PageHeader title="Home" description="Overview of your device or service." />

      {/* A grid of cards showing key metrics or status indicators for the device or service. */}
      <section className="grid">
        <StatusCard title="Status" description="Online" badge={{ type: 'success', label: 'Healthy' }} />
        <StatusCard title="Uptime" description="12d 4h" badge={{ type: 'success', label: 'Stable' }} />
        <StatusCard title="Alerts" description="2" badge={{ type: 'warning', label: 'Needs attention' }} />
      </section>

      {/* A table showing recent activity or events related to the device or service. */}
      <section>
        <h2>Recent activity</h2>
        <StatusTable
          rows={[
            { event: 'System reboot', time: '11:23', status: { type: 'success', label: 'OK' } },
            { event: 'Network outage', time: '10:58', status: { type: 'danger', label: 'Failed' } },
            { event: 'Firmware check', time: '10:42', status: { type: 'success', label: 'OK' } },
            { event: 'Sensor calibration', time: '09:15', status: { type: 'warning', label: 'Warning' } },
            { event: 'Cloud sync', time: '08:03', status: { type: 'danger', label: 'Failed' } },
            { event: 'System reboot', time: '11:23', status: { type: 'success', label: 'OK' } },
            { event: 'Network outage', time: '10:58', status: { type: 'danger', label: 'Failed' } },
            { event: 'Firmware check', time: '10:42', status: { type: 'success', label: 'OK' } },
            { event: 'Sensor calibration', time: '09:15', status: { type: 'warning', label: 'Warning' } },
            { event: 'Cloud sync', time: '08:03', status: { type: 'danger', label: 'Failed' } },
          ]}
        />
      </section>
    
    </div>
  )
}
