import React from 'react'
import '../styles/style.css'

const Login = () => {
  return (
    <div className="login-container">
        <h1>Login Page</h1>
        <p><a href="/register" style={{ color: 'white' }}>dont have an account? click here to sign up</a></p>
        <input type="text" id="username" placeholder="enter your username " />
        <input type="password" id="password" placeholder="enter your password " />
        <button id="login-button">Login</button>
    </div>
  )
}

export default Login
