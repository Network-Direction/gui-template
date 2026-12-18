/**
 * @fileoverview Page. The 'Settings' page.
 * Dummy page with no functionality, used as a template.
 * @exports Settings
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
              name: "device-name",
              type: "text",
              placeholder: "My device",
            },
            {
              kind: "dropdown",
              label: "Region",
              name: "region",
              placeholder: "Select a Region",
              options: ["Europe", "North America", "Asia Pacific"],
            },
            {
              kind: "toggle",
              label: "Notifications",
              name: "Notifications",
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
              name: "hostname",
              type: "text",
              placeholder: "device.local",
            },
            {
              kind: "dropdown",
              label: "Connection Mode",
              name: "connection-mode",
              placeholder: "Select a mode",
              options: ["DHCP", "Static", "Manual"],
            },
            {
              kind: "toggle",
              label: "Auto Reconnect",
              name: "Auto Reconnect",
              description: "Reconnect automatically if the connection drops.",
              defaultState: "off",
            },
          ],
        },
      ]}
    />
  );
}
