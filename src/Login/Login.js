import React from 'react'
import "./Login.css"
import GoogleIcon from '@mui/icons-material/Google';
import MicrosoftIcon from '@mui/icons-material/Microsoft';
import FacebookIcon from '@mui/icons-material/Facebook';
import { useNavigate } from 'react-router-dom';
const Login = () => {
  const navigate=useNavigate()
  const handleChange1=()=>{
      navigate("/home")
  }
  const handleChange3=()=>{
    navigate("/signup")
}
    const handleForgot=()=>{
      navigate("/forgotPassword")
    }
  return (
    <>
    
     <div className='common'>
    <div className='container'>
          <div className='fi'>
            <div className='first'>
        <fieldset>
          <div className='wel'>
        <h1>Welcome!</h1>
        </div>
        <h4 style={{marginLeft:80}}>Please enter the details to login and get started</h4>
          <div className='fis'>
          <div className='field1'>
            <label>Email</label><br></br>
            <input type="text" name='username' placeholder='choose email' required></input>
          </div>
          <div className='field1'>
            <label>Password</label><br></br>
            <input type="password" name='password' placeholder='Enter password' required></input>
          </div>
          </div>
          <div className='fp' onClick={handleForgot}>Forgot password?</div>
         <div className='su'>
         <h3 className='bt' onClick={handleChange1}>Login</h3>
         <h3 className='bt' onClick={handleChange3}>Sign Up</h3>
        </div>
      
        
        <h1></h1>
         <h3 style={{marginLeft:175}}>Or continue with</h3>
         <GoogleIcon style={{marginLeft:240}}/>
         <MicrosoftIcon style={{marginLeft:20}}/>
         <FacebookIcon style={{marginLeft:20}}/>
         </fieldset>
         </div>
         </div>
         </div>
        
         <div className='second'>
          
         </div>
         </div>
         
         
    </>
  )
}

export default Login



