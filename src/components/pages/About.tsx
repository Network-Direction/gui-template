/**
 * @fileoverview The 'About' page component
 * Dummy page with no functionality, used as a template.
 */


/**
 * The 'About' template page.
 */
export function About() {
  return (
    <div className="page stack">
      {/* Header section. */}
      <header className="page-header">
        <h1>About</h1>
        <p>Information about this application.</p>
      </header>

      {/* A card to show specific information about the application, such as version number or description. */}
      <div className="card">
        <h2>MyApp</h2>
        <p>
          A template interface for a device or cloud service. Replace this text
          with a description of your product.
        </p>
        <p className="text-muted">Version 0.0.0</p>
      </div>
    </div>
  )
}
