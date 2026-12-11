function Settings() {
  return (
    <div className="page stack">
      <header className="page-header">
        <h1>Settings</h1>
        <p>Configure how the application behaves.</p>
      </header>

      <form className="card" onSubmit={(e) => e.preventDefault()}>
        <h2>General</h2>
        <div className="field">
          <label htmlFor="device-name">Device name</label>
          <input id="device-name" className="input" type="text" placeholder="My device" />
        </div>
        <div className="field">
          <label htmlFor="region">Region</label>
          <select id="region" className="select" defaultValue="">
            <option value="" disabled>Select a region</option>
            <option>Europe</option>
            <option>North America</option>
            <option>Asia Pacific</option>
          </select>
        </div>
        <div className="setting-row">
          <div>
            <strong>Notifications</strong>
            <p className="text-muted">Receive alerts when something needs attention.</p>
          </div>
          <input type="checkbox" aria-label="Notifications" defaultChecked />
        </div>
        <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', marginTop: '1rem' }}>
          <button className="btn" type="submit">Save changes</button>
          <button className="btn btn-secondary" type="button">Cancel</button>
        </div>
      </form>
    </div>
  )
}

export default Settings
