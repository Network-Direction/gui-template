/**
  @fileoverview The 'Settings' page component
  Dummy page with no functionality, used as a template.
*/

// Atoms
// import { PageHeader } from '../atoms/PageHeader.tsx';

// Molecules
// import { TextField } from '../molecules/TextField.tsx';
// import { DropDown } from '../molecules/DropDown.tsx';
// import { ToggleRow } from '../molecules/ToggleRow.tsx';
// import { FormButtons } from '../molecules/FormButtons.tsx';


import { FormTemplate } from "../templates/FormTemplate";


export function Settings() {
  return (
    <FormTemplate
      title="Settings"
      description="Configure how the application behaves"
      subheading="General"
      fields={[
        { kind: "text", label: "Device Name", usage: "device-name", type: "text", placeholder: "My device" },
        { kind: "dropdown", label: "Region", usage: "region", placeholder: "Select a Region", options: ["Europe", "North America", "Asia Pacific"] },
        { kind: "toggle", label: "Notifications", description: "Receive alerts when something needs attention.", defaultState: "on" },
      ]}
    />
  );
}
