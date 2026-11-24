import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import Navbar from './components/Navbar'
import RegisterPage from './pages/auth/RegisterPage'
import LoginPage from './pages/auth/LoginPage'

const App = () => {
  return (
    <>
     <Navbar />
     <Routes>
        <Route path="/" element={<Home />}/>
        <Route path='/register' element={<RegisterPage />} />
        <Route path='/login' element={<LoginPage /> } />
     </Routes>
    </>
  )
}

export default App