import { Navigate, Route, Routes } from 'react-router'
import RegisterPage from './pages/RegisterPage'
import LoginPage from './pages/LoginPage'
import UsuariosPage from './pages/UsuariosPage'
import InitPage from './pages/InitPage'
import SavingsPage from './pages/SavingsPage'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<InitPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/usuarios" element={<UsuariosPage />} />
      <Route path="/saving" element={<SavingsPage />} />
      
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}