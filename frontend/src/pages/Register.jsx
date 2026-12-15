import React from 'react'
import '../styles/style.css'
import { Link } from 'react-router-dom';

const Register = () => {
  return (
    <div className="register-container">
        
        <h1>Register Page</h1>
        <p><Link to="/login" style={{ color: 'white' }}>already have an account? click here to login</Link></p>
        <form id="register-form">
            <input type="text" id="username" placeholder="enter your username " required/>
            <input type="password" id="password" placeholder="enter your password " required/>
            <input type="password" id="confirm-password" placeholder="confirm your password " required/>
            <button type="submit" id="register-button">Register</button>
        </form>
        <p id="message"></p>
        
    </div>
  )
}

export default Register
