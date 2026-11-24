import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Navbar from './components/Navbar'
import RegisterPage from './pages/auth/RegisterPage'
import LoginPage from './pages/auth/LoginPage'
import LandingPage from './pages/public/LandingPage'
import FeaturePage from './pages/public/FeaturePage'
import AboutPage from './pages/public/AboutPage'
import ContactPage from './pages/public/ContactPage'
import NotFound from './pages/NotFound'
import ProtectedRoute from './components/auth/ProtectedRoute'
import OwnerLayout from './pages/owner/OwnerLayout'
import OwnerDashboard from './components/owner/OwnerDashboard'

const App = () => {
  return (
    <>
     <Navbar />
     <Routes>
        <Route path='*' element={<NotFound />} />
        <Route path="/" element={<LandingPage />}/>
        <Route path='/features' element={<FeaturePage />} />
        <Route path='/about' element={<AboutPage /> } />
        <Route path='/contact' element={<ContactPage />} />
        <Route path='/register' element={<RegisterPage />} />
        <Route path='/login' element={<LoginPage /> } />
        <Route path='/owner' element={<ProtectedRoute><OwnerLayout /></ProtectedRoute>} >
          <Route index element={ < OwnerDashboard />} />
        </Route>
     </Routes>
    </>
  )
}

export default App