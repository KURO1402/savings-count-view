import { Navigate, Route, Routes } from 'react-router'
import RegisterPage from './pages/RegisterPage'
import LoginPage from './pages/LoginPage'
import UsuariosPage from './pages/UsuariosPage'
import InitPage from './pages/InitPage'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<InitPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/usuarios" element={<UsuariosPage />} />
      
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}