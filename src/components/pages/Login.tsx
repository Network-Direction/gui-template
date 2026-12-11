/**
  @fileoverview The 'Login' page component
  Dummy page with no functionality, used as a template.
*/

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
        
        {/* Username */}
        <div className="field">
          <label htmlFor="username">Username</label>
          <input id="username" className="input" type="text" autoComplete="username" />
        </div>
        
        {/* Password */}
        <div className="field">
          <label htmlFor="password">Password</label>
          <input id="password" className="input" type="password" autoComplete="current-password" />
        </div>

        {/* Submit button */}
        <button className="btn btn-block" type="submit">Sign in</button>
      </form>
    </div>
  )
}
