import React from 'react'
import { Route, Routes } from 'react-router-dom'
import SignUp from './SignUp'
import Login from './Login'
const Pages = () => {
  return (
    <Routes>
      <Route path='/' element={<SignUp/>}/>
      <Route path='/login' element={<Login/>}/>
    </Routes>
  )
}

export default Pages
