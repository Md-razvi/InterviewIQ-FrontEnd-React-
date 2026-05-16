import React from 'react'

const Login = () => {
    const [loginForm,setLoginForm]=useState(
        {
            email:"",
            password:""
        })
  return (
    <div className='auth-page '>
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
                    <Form handleSubmit={handleSubmit}handleChange={handleChange} formData={formData} isSignUp={false}/>
                </div>
            </div>
        </div>
    </div>
  )
  
}

export default Login
