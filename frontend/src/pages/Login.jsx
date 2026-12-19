import React from 'react'
import '../styles/style.css'
import { Link } from 'react-router-dom';
const Login = () => {
  return (
    <div className="login-container">
        <h1>Login Page</h1>
        <p><Link to="/register" style={{ color: 'white' }}>dont have an account? click here to sign up</Link></p>
        <form>
            <input type="text" id="username" placeholder="enter your username " />
            <input type="password" id="password" placeholder="enter your password " />
            <button type="submit" id="login-button">Login</button>
        </form>
        <p id="loginMessage"></p>
    </div>
  )
}

export default Login
