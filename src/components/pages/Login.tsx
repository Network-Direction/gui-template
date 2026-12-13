/**
  @fileoverview The 'Login' page component
  Dummy page with no functionality, used as a template.
*/

import { TextField } from "../molecules/TextField";

/**
 * The 'Login' template page.
 * Displayed outside the standard layout (no sidebar)
 */
export function Login() {
  return (
    <div className="page-center">
      {/* A card in the centre of the page. */}
      <form className="card auth-card" onSubmit={(e) => e.preventDefault()}>
        <h1>Login</h1>
        <p className="text-muted">Sign in to continue.</p>
        
        <TextField label="Username" usage="username" type="text" placeholder="username" />
        <TextField label="Password" usage="password" type="password" placeholder="current-password" />

        {/* Submit button */}
        <button className="btn btn-block" type="submit">Sign in</button>
      </form>
    </div>
  )
}
