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
import OwnerStaff from './components/owner/OwnerStaff'
import OwnerSettings from './components/owner/OwnerSettings'
import Preloader from './components/Preloader'
import GuestRoute from './components/GuestRoute'

const App = () => {
  return (
    <>
    <Preloader>
     <Routes>
        <Route path='*' element={<NotFound />} />
        <Route element={<PublicLayout />} >
            <Route path="/" element={<LandingPage />}/>
            <Route path='/features' element={<FeaturePage />} />
            <Route path='/about' element={<AboutPage /> } />
            <Route path='/contact' element={<ContactPage />} />
            <Route element={<GuestRoute />}>
                <Route path='/register' element={<RegisterPage />} />
                <Route path='/login' element={<LoginPage /> } />
                <Route path='/forgot-password' element={ <ForgotPassword />} />
                <Route path='/verify-otp' element={<VerifyOTP />} />
                <Route path='/reset-password' element={<ResetPassword />} />
            </Route>
        </Route>


        <Route path='/owner' element={<ProtectedRoute><OwnerLayout /></ProtectedRoute>} >
            <Route index element={<Navigate to="/owner/dashboard" replace />} />
            <Route path='dashboard' element={ <ProtectedRoute ownerOnly>< OwnerDashboard /></ProtectedRoute>} />
            <Route path='products' element={<ProtectedRoute permission="products"><OwnerProducts /></ProtectedRoute>} />
            <Route path='sales' element={<ProtectedRoute permission="sales">< OwnerSales /></ProtectedRoute>} />
            <Route path='analytics' element={<ProtectedRoute permission="analytics">< OwnerAnalytics /></ProtectedRoute>} />
            <Route path='profile' element={<ProtectedRoute ownerOnly>< OwnerProfile /></ProtectedRoute>} />
            <Route path='staff' element={<ProtectedRoute ownerOnly><OwnerStaff /></ProtectedRoute>} />
            <Route path='settings' element={<ProtectedRoute ownerOnly><OwnerSettings /></ProtectedRoute>} />
        </Route>
     </Routes>
     </Preloader>
    </>
  )
}

export default App