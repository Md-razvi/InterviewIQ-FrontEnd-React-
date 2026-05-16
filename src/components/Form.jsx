import React from 'react'
import { Link } from 'react-router-dom';
import SignUp from './SignUp';
const Form = ({handleSubmit,handleChange,formData,isSignUp}) => {
  return (
    <form id='sigupForm' onSubmit={handleSubmit} >
                {isSignUp &&  <label htmlFor="name">Name</label>}
                {isSignUp && <input type="text" 
                    id='name' name='name'  
                    placeholder='Eg: Rahul Verma'
                     value={formData.name}
                     onChange={handleChange}
                     required />}
                
                    <label htmlFor="email">Email</label>
                  
                    <input 
                     type="email"
                    id='email'
                    name='email'
                    placeholder='Eg: rahulverma@gmail.com'
                    value={formData.email}
                    onChange={handleChange}
                    required />
                    <label htmlFor="password">Password</label>
                    <input 
                    type="password"
                    id='password'
                    name='password'
                    placeholder='Enter your password'
                    value={formData.password}
                    onChange={handleChange}
                    required />
                   {isSignUp && <label htmlFor="confirm">Confirm Password</label>}
                   { isSignUp &&  <input 
                    type="password"
                    id='confirm'
                    name='confirmPassword'
                    placeholder='Re-enter password'
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    required />}
                    <button type="submit"className='btn btn-primary btn-full'>Sign Up</button>
                    {isSignUp && <p className="bottom-Text">Already have an account? &nbsp;
                        <Link id ="link" to='/login'>Login</Link></p>}
                    {!SignUp && <p className="bottom-Text">Do not have an account? &nbsp;
                        <Link id ="link" to='/register'>Register Here</Link></p>}
                </form>
  )
}

export default Form
