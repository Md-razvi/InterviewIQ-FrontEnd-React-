import React from 'react'

import { useState } from 'react';
import Form from './Form';
import brand from '../assets/neural.png'

const SignUp = () => {
    const [formData,setFormData]=useState({
        name:"",
        email:"",
        password:"",
        confirmPassword:""
    });
    const handleChange=(e)=>{
        setFormData({
            ...formData,
            [e.target.name]:e.target.value})
    }
    const handleSubmit=async (e)=>{
            e.preventDefault();
            if(formData.password!==formData.confirmPassword){
                alert("Password do not match , retry ");
                return;
            }
            try{
                const response= await fetch("http://localhost:8080/auth/register",{
                    method:'POST',
                     headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify(formData),
                });
            }catch(e){
                console.log("Error :"+e);
            }

            console.log(formData);
    }

  return (
    <div className='auth-page signup-page'>
        <div className='split-container'>
            <div className="split-left">
                <div className="brand-block">
                    <div className="brand-logo">InterviewIQ</div>
                    <div className="brand-tagline">AI Mock Interview PLatform</div>
                </div>
                <img src={brand} alt="brandImage -Illustration" />
            </div>
            <div className='split-right'>
                <div className='auth-card'>
                    <h2>Create your Account</h2>
                    <p className='muted'>Start Practising with AI</p>
                    <Form handleSubmit={handleSubmit}handleChange={handleChange} formData={formData} isSignUp={true}/>
                </div>
            </div>
        </div>
    </div>
  )
}

export default SignUp;
