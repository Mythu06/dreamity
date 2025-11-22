import React from 'react'
import "./Signup.css"
import { useNavigate } from 'react-router-dom';

export default function Signup() {
  const navigate=useNavigate()
  const handleChange2=()=>{
    navigate("/")
 }
  
  return (
    <>
    <div className='main'>
    <div className='bg'>
    
    <img className='bbg' src='https://images.pexels.com/photos/399161/pexels-photo-399161.jpeg?auto=compress&cs=tinysrgb&w=600' alt='No'></img>
    <div className='qu'>
      <h1>Make your dream</h1>
      <h1 style={{marginLeft:140}}> into reality</h1>
    </div>
    
    </div>
    <div className='contain'>
    <div className='si'>
    <h1>Sign Up</h1>
    </div>
    <div className='txts'>
    <div className='txt'>
    <label style={{marginRight:170,fontSize:20}}>Username</label>
    
    <input type="text" name="username" placeholder='choose a username'></input>
    </div>
    <div className='txt'>
    <label style={{marginRight:200,fontSize:20}}>Email</label>
    <input type="text" name="email" placeholder='choose a email'></input>
    </div>
    <div className='txt'>
    <label style={{marginRight:170,fontSize:20}}>Password</label>
    <input type="password" name="password" placeholder='password'></input>
    </div>
    <div className='txt'>
    <label style={{marginRight:90,fontSize:20}}>Confirm password</label>
    <input type="password" name="con password" placeholder='confirm password'></input>
    </div>
    <div>
      <h3 className='sub' onClick={handleChange2}>Register</h3>
    </div>
    </div>
    
    
    </div>
    </div>
    </>
    
  );
}
