/**
 * @fileoverview The 'About' page component
 * Dummy page with no functionality, used as a template.
 */


// Config
import { APP_NAME, APP_DESCRIPTION, APP_VERSION } from '../../config/app.ts';

// Atoms
import { PageHeader } from '../atoms/PageHeader.tsx';


/**
 * The 'About' template page.
 */
export function About() {
  return (
    <div className="page stack">
      <PageHeader title="About" description="Information about this application." />

      {/* A card to show specific information about the application, such as version number or description. */}
      <div className="card">
        <h2>{APP_NAME}</h2>
        <p>
          {APP_DESCRIPTION}
        </p>
        <p className="text-muted">Version {APP_VERSION}</p>
      </div>
    </div>
  )
}
