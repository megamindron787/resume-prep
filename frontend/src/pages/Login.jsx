import React from 'react'
import '../styles/style.css'
import { Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';
const Login = () => {

  const navigate = useNavigate();
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [message, setMessage] = useState("")

  function usernameChange(e){
    setUsername(e.target.value)
  }

  function passwordChange(e){
    setPassword(e.target.value)
  }

  async function handleLogin(e){
    e.preventDefault()

    const url = "http://localhost:8000/api/v1/login";
    
    try{
      const response = await fetch(url,{
        method : "POST",
        headers : {
          "Content-Type" : "application/json"
        },
        body : JSON.stringify({ username : username, password : password })
      })

      const data = await response.json();

      if(response.ok){
        navigate("/upload");
      }

      else if(response.status == 422){
        setMessage("Username must be 3-50 characters and password must be 6-50 characters.");
      }

      else{
        setMessage(data.detail);
      }

    }
    catch(error){
      setMessage("Invalid username or password")
    }
  }

  return (
    <div className="login-container">
        <h1>Login Page</h1>
        <p><Link to="/register" style={{ color: 'white' }}>dont have an account? click here to sign up</Link></p>
        <form id="login-form" onSubmit={handleLogin}>
            <input type="text" id="username" placeholder="enter your username " onChange={usernameChange} />
            <input type="password" id="password" placeholder="enter your password " onChange={passwordChange} />
            <button type="submit" id="login-button">Login</button>
        </form>
        <p id="loginMessage" style={{color: 'white'}}>{message}</p>
    </div>
  )
}

export default Login
