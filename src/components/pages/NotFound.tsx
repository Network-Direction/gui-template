/**
 * @fileoverview Page. 404 - Not Found error page.
 * @exports NotFound
 */

import { InfoTemplate } from "../templates/InfoTemplate";

/**
 * The 404 page. Shown by the catch-all route when no other route matches.
 */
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
