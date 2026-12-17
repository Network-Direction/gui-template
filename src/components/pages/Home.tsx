/**
 * @fileoverview Page. The 'Home' page.
 * Dummy page with no functionality, used as a template.
 * @exports Home
 */

import { InfoTemplate } from "../templates/InfoTemplate";

/**
 * The 'Home' template page.
 */
export function Home() {
  return (
    <InfoTemplate
      title="Home"
      description="Overview of your device or service."
      entries={[
        {
          kind: "grid",
          statusCards: [
            {
              title: "Status",
              value: "Online",
              badge: { type: "success", label: "Healthy" },
            },
            {
              title: "Uptime",
              value: "12d 4h",
              badge: { type: "success", label: "Stable" },
            },
            {
              title: "Alerts",
              value: "2",
              badge: { type: "warning", label: "Needs attention" },
            },
          ],
        },
        {
          kind: "table",
          title: "Recent Activity",
          rows: [
            {
              event: "System reboot",
              time: "11:23",
              status: { type: "success", label: "OK" },
            },
            {
              event: "Network outage",
              time: "10:58",
              status: { type: "danger", label: "Failed" },
            },
            {
              event: "Firmware check",
              time: "10:42",
              status: { type: "success", label: "OK" },
            },
            {
              event: "Sensor calibration",
              time: "09:15",
              status: { type: "warning", label: "Warning" },
            },
            {
              event: "Cloud sync",
              time: "08:03",
              status: { type: "danger", label: "Failed" },
            },
          ],
        },
      ]}
    />
  );
}
