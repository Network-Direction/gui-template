/**
  @fileoverview The 'Settings' page component
  Dummy page with no functionality, used as a template.
*/

/**
 * The 'Settings' template page.
 */
export function Settings() {
  return (
    <div className="page stack">
      {/* Header section. */}
      <header className="page-header">
        <h1>Settings</h1>
        <p>Configure how the application behaves.</p>
      </header>

      {/* A form to configure settings for the application. */}
      <form className="card" onSubmit={(e) => e.preventDefault()}>
        <h2>General</h2>

        {/* A textfield to configure the device name. */}
        <div className="field">
          <label htmlFor="device-name">Device name</label>
          <input id="device-name" className="input" type="text" placeholder="My device" />
        </div>

        {/* A dropdown to configure the region. */}
        <div className="field">
          <label htmlFor="region">Region</label>
          <select id="region" className="select" defaultValue="">
            <option value="" disabled>Select a region</option>
            <option>Europe</option>
            <option>North America</option>
            <option>Asia Pacific</option>
          </select>
        </div>

        {/* A toggle to configure notifications. */}
        <div className="setting-row">
          <div>
            <strong>Notifications</strong>
            <p className="text-muted">Receive alerts when something needs attention.</p>
          </div>
          <input type="checkbox" aria-label="Notifications" defaultChecked />
        </div>

        {/* Action buttons. */}    
        <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', marginTop: '1rem' }}>
          <button className="btn" type="submit">Save changes</button>
          <button className="btn btn-secondary" type="button">Cancel</button>
        </div>
      </form>
    </div>
  )
}
