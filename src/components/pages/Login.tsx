/**
  @fileoverview The 'Login' page component
  Dummy page with no functionality, used as a template.
*/

import { SubmitTemplate } from "../templates/SubmitTemplate";

/**
 * The login page. This uses the SubmitTemplate.
 */
export function Login() {
  return (
    <SubmitTemplate
      title="Login"
      description="Sign in to continue"
      textFields={[
        { label: "Username", usage: "username", type: "text", placeholder: "Username" },
        { label: "Password", usage: "password", type: "password", placeholder: "current-password" },
      ]}
      submitLabel="Sign In"
      cancelLabel="Cancel"
    />
  );
}
