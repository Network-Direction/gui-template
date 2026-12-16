/**
 * @fileoverview The 'About' page component
 * Dummy page with no functionality, used as a template.
 */


import { InfoTemplate } from '../templates/InfoTemplate.tsx';


// Config
import { name, description, version } from '../../../package.json';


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
          subheading: name,
          contents: [
            { text: description },
            { text: `Version ${version}`, secondary: true}
          ],
        },
      ]}
    />
  );
}
