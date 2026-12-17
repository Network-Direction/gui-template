/**
 * @fileoverview Page. 403 - Forbidden error page.
 * @exports Forbidden
 */

import { InfoTemplate } from "../templates/InfoTemplate";

/**
 * The 403 page. Shown when the user is not allowed to see a page.
 */
export function Forbidden() {
  return (
    <InfoTemplate
      title="Error - 403"
      description="Forbidden"
      entries={[
        {
          kind: "info",
          subheading: "Access is denied",
          contents: [
            {
              text: "You do not have access to the resource you are attempting to reach",
            },
          ],
        },
      ]}
    />
  );
}
