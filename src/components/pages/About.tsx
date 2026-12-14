/**
 * @fileoverview The 'About' page component
 * Dummy page with no functionality, used as a template.
 */


import { InfoTemplate } from '../templates/InfoTemplate.tsx';


// Config
import { APP_NAME, APP_DESCRIPTION, APP_VERSION } from '../../config/app.ts';


/**
 * The 'About' page.
 */
export function About() {
  return (
    <InfoTemplate
      title="About"
      description="Information about this application."
      entries={[
        {
          kind: "info",
          subheading: APP_NAME,
          contents: [
            { text: APP_DESCRIPTION },
            { text: `Version ${APP_VERSION}`, secondary: true}
          ],
        },
      ]}
    />
  );
}
