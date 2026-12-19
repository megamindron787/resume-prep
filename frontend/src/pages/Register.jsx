
import '../styles/style.css';
import { Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';


const Register = () => {
  
  const navigate = useNavigate();

  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [message, setMessage] = useState("")

  function usernameChange(e){
    setUsername(e.target.value)
  }

  function passwordChange(e){
    setPassword(e.target.value)
  }

  function confirmPasswordChange(e){
    setConfirmPassword(e.target.value)
  }


  async function handleSubmit(e){
    e.preventDefault();

    if(password !=confirmPassword){
      setMessage("Passwords do not match!")
      return;
    }

    try{
      const url = "http://localhost:8000/api/v1/register";
      const response = await fetch(url,{
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ username : username, password : password })
      })

      const data = await response.json();

      if(response.ok){
        navigate("/upload");
      }
      else if(response.status == 422){
        setMessage("Username must be 3-50 characters and password must be 6-50 characters.");
      }
      else if (response.status == 409) {
        setMessage("Username already exists. Please choose another.");
      }
      else{
        setMessage(data.detail);
      }
    }
    catch(error){
      setMessage("some error occured");
    }
  }

  return (
    <div className="register-container">
        
        <h1>Register Page</h1>
        <p><Link to="/login" style={{ color: 'white' }}>already have an account? click here to login</Link></p>
        <form id="register-form" onSubmit={handleSubmit}>
            <input type="text" id="username" placeholder="enter your username " required value={username} onChange={usernameChange}/>
            <input type="password" id="password" placeholder="enter your password " required value={password} onChange={passwordChange}/>
            <input type="password" id="confirm-password" placeholder="confirm your password " required value={confirmPassword} onChange={confirmPasswordChange}/>
            <button type="submit" id="register-button">Register</button>
        </form>
        <p id="registerMessage" style={{color: 'white'}}>{message}</p>
    </div>
  )
}

export default Register
