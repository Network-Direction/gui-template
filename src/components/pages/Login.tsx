/**
 * @fileoverview Page. The 'Login' page.
 * Dummy page with no functionality, used as a template.
 * @exports Login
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
        {
          label: "Username",
          name: "username",
          type: "text",
          autoComplete: "username",
        },
        {
          label: "Password",
          name: "password",
          type: "password",
          autoComplete: "current-password",
        },
      ]}
      submitLabel="Sign In"
      cancelLabel="Cancel"
    />
  );
}
