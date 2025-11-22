// ForgotPassword.js
import React, { useState } from 'react';
import './ForgotPassword.css'; 
import { useNavigate } from 'react-router-dom';

const ForgotPassword = () => {
    const [email, setEmail] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        // Handle the password reset logic here
        console.log('Password reset link sent to:', email);
    };
    // const navigate=useNavigate
    // const handleFp=()=>{
    //    navigate("signup")
    // }

    return (
        <div className="forgot-password-container">
            <div className="form-container">
                <h2>Forgot Password</h2>
                <p>Please enter your email address to reset your password.</p>
                <form onSubmit={handleSubmit}>
                    <input
                        type="email"
                        placeholder="Enter your email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />
                    <button type="submit">Send Reset Link</button>
                </form>
                <p>
                    Remembered your password? <a href="/">Log in</a>
                </p>
            </div>
        </div>
    );
};

export default ForgotPassword;
