/**
 * @fileoverview The 'Home' page component
 * Dummy page with no functionality, used as a template.
 */


/**
 * The 'Home' template page.
 */
export function Home() {
  return (
    <div className="page stack">

      {/* Header section. */}
      <header className="page-header">
        <h1>Home</h1>
        <p>Overview of your device or service.</p>
      </header>

      {/* A grid of cards showing key metrics or status indicators for the device or service. */}
      <section className="grid">
        <div className="card">
          <span className="card-label">Status</span>
          <p className="card-value">Online</p>
          <span className="badge badge-success">Healthy</span>
        </div>
        <div className="card">
          <span className="card-label">Uptime</span>
          <p className="card-value">12d 4h</p>
          <span className="text-muted">Since last restart</span>
        </div>
        <div className="card">
          <span className="card-label">Alerts</span>
          <p className="card-value">2</p>
          <span className="badge badge-warning">Needs attention</span>
        </div>
      </section>

      {/* A table showing recent activity or events related to the device or service. */}
      <section>
        <h2>Recent activity</h2>
        <div className="table-wrap">
          <table className="table">
            <thead>
              <tr>
                <th>Event</th>
                <th>Time</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Firmware check</td>
                <td>10:42</td>
                <td><span className="badge badge-success">OK</span></td>
              </tr>
              <tr>
                <td>Sensor calibration</td>
                <td>09:15</td>
                <td><span className="badge badge-warning">Warning</span></td>
              </tr>
              <tr>
                <td>Cloud sync</td>
                <td>08:03</td>
                <td><span className="badge badge-danger">Failed</span></td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    
    </div>
  )
}
