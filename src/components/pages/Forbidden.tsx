/**
 * @fileoverview 403 - Forbidden
 * Error Page
 */

import { InfoTemplate } from "../templates/InfoTemplate.tsx";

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
