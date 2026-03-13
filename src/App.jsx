import './App.css'
import { BrowserRouter, Routes, Route } from 'react-router'
import Start from './pages/Start'
import UserLogin from './pages/UserLogin'
import Home from './pages/Home'
import CaptainSignup from './pages/CaptainSignUp'
import UserSignup from './pages/UserSignup'
import CaptainLogin from './pages/CaptainLogin'
import CaptainHome from './pages/CaptainHome'
import ProtectedRoute from './pages/ProtectedRoutes'
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Start />} />
        <Route path="/login" element={<UserLogin />} />
        <Route path="/signup" element={<UserSignup />} />
        <Route path="/home" element={
          <ProtectedRoute>
             <Home />
          </ProtectedRoute>
        } />
        <Route path="/captain-signup" element={<CaptainSignup />} />
        <Route path="/captain-login" element={<CaptainLogin />} />
        <Route path="/captain-home" element={
          <ProtectedRoute>
            <CaptainHome />
          </ProtectedRoute>  
        } />
      </Routes>
    </BrowserRouter>
  )
}

export default App