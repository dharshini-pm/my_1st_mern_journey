import { useState } from 'react'

function Login({ name, setName, email, setEmail, password, setPassword, handleLogin, handleRegister }) {
  const [isRegister, setIsRegister] = useState(false)

  return (
    <div className="auth-card">
      <h1 className="auth-logo">DSA Tracker</h1>
      <p className="auth-sub">
        {isRegister ? "Create your account" : "Welcome back, please login"}
      </p>

      {isRegister && (
        <input className="input" value={name} onChange={(e) => setName(e.target.value)} placeholder="Full name" />
      )}
      <input className="input" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" />
      <input className="input" type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password" />

      <button className="btn btn-full" onClick={isRegister ? handleRegister : handleLogin}>
        {isRegister ? "Register" : "Login"}
      </button>

      <p className="auth-switch">
        {isRegister ? "Already have an account?" : "New here?"}{" "}
        <span onClick={() => setIsRegister(!isRegister)}>
          {isRegister ? "Login" : "Register"}
        </span>
      </p>
    </div>
  )
}

export default Login