import './App.css'
import { BrowserRouter, Routes, Route } from 'react-router'
import Start from './pages/Start'
import UserLogin from './pages/UserLogin'
import Home from './pages/Home'
import CaptainSignup from './pages/CaptainSignUp'
import UserSignup from './pages/UserSignup'
import CaptainLogin from './pages/CaptainLogin'
import CaptainHome from './pages/CaptainHome'
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Start />} />
        <Route path="/login" element={<UserLogin />} />
        <Route path="/signup" element={<UserSignup />} />
        <Route path="/home" element={<Home />} />
        <Route path="/captain-signup" element={<CaptainSignup />} />
        <Route path="/captain-login" element={<CaptainLogin />} />
        <Route path="/captain-home" element={<CaptainHome />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App