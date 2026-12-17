/**
  @fileoverview The 'Settings' page component
  Dummy page with no functionality, used as a template.
  @exports Settings
*/

import { FormTemplate } from "../templates/FormTemplate";

/**
 * The settings page, containing areas that can be configured.
 * Each area is rendered in a separate card.
 */
export function Settings() {
  return (
    <FormTemplate
      title="Settings"
      description="Configure how the application behaves"
      cards={[
        {
          subheading: "General",
          fields: [
            {
              kind: "text",
              label: "Device Name",
              usage: "device-name",
              type: "text",
              placeholder: "My device",
            },
            {
              kind: "dropdown",
              label: "Region",
              usage: "region",
              placeholder: "Select a Region",
              options: ["Europe", "North America", "Asia Pacific"],
            },
            {
              kind: "toggle",
              label: "Notifications",
              description: "Receive alerts when something needs attention.",
              defaultState: "on",
            },
          ],
        },
        {
          subheading: "Network",
          fields: [
            {
              kind: "text",
              label: "Hostname",
              usage: "hostname",
              type: "text",
              placeholder: "device.local",
            },
            {
              kind: "dropdown",
              label: "Connection Mode",
              usage: "connection-mode",
              placeholder: "Select a mode",
              options: ["DHCP", "Static", "Manual"],
            },
            {
              kind: "toggle",
              label: "Auto Reconnect",
              description: "Reconnect automatically if the connection drops.",
              defaultState: "off",
            },
          ],
        },
      ]}
    />
  );
}
