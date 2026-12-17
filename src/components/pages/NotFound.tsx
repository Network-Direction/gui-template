/**
 * @fileoverview 404 - Not Found
 * Error Page
 */


import { InfoTemplate } from '../templates/InfoTemplate.tsx';


export function NotFound() {
  return (
    <InfoTemplate
      title="Error - 404"
      description="Page not found"
      entries={[
        {
          kind: "info",
          subheading: "Page not found",
          contents: [
            { text: "The page you have been looking for has not been found" },
          ],
        },
      ]}
    />
  );
}
