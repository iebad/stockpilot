import { Navigate, Route, Routes } from 'react-router-dom'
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
import PublicLayout from './pages/public/PublicLayout'
import OwnerProfile from './components/owner/OwnerProfile'
import OwnerProducts from './components/owner/OwnerProducts'
import OwnerSales from './components/owner/OwnerSales'
import OwnerAnalytics from './components/owner/OwnerAnalytics'
import ForgotPassword from './pages/auth/ForgotPassword'
import VerifyOTP from './pages/auth/VerifyOTP'
import ResetPassword from './pages/auth/ResetPassword'

const App = () => {
  return (
    <>
     <Routes>
        <Route path='*' element={<NotFound />} />
        <Route element={<PublicLayout />} >
            <Route path="/" element={<LandingPage />}/>
            <Route path='/features' element={<FeaturePage />} />
            <Route path='/about' element={<AboutPage /> } />
            <Route path='/contact' element={<ContactPage />} />
            <Route path='/register' element={<RegisterPage />} />
            <Route path='/login' element={<LoginPage /> } />
            <Route path='/forgot-password' element={ <ForgotPassword />} />
            <Route path='/verify-otp' element={<VerifyOTP />} />
            <Route path='/reset-password' element={<ResetPassword />} />
        </Route>


        <Route path='/owner' element={<ProtectedRoute><OwnerLayout /></ProtectedRoute>} >
            <Route path='/owner' element={<Navigate to="/owner/dashboard" replace />} />
            <Route path='dashboard' element={ < OwnerDashboard />} />
            <Route path='products' element={<OwnerProducts />} />
            <Route path='sales' element={< OwnerSales />} />
            <Route path='analytics' element={< OwnerAnalytics />} />
            <Route path='profile' element={< OwnerProfile />} />
        </Route>
     </Routes>
    </>
  )
}

export default App