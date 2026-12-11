function Login() {
  return (
    <div className="page-center">
      <form className="card auth-card" onSubmit={(e) => e.preventDefault()}>
        <h1>Login</h1>
        <p className="text-muted">Sign in to continue.</p>
        <div className="field">
          <label htmlFor="username">Username</label>
          <input id="username" className="input" type="text" autoComplete="username" />
        </div>
        <div className="field">
          <label htmlFor="password">Password</label>
          <input id="password" className="input" type="password" autoComplete="current-password" />
        </div>
        <button className="btn btn-block" type="submit">Sign in</button>
      </form>
    </div>
  )
}

export default Login
