import { Routes, Route } from 'react-router-dom'

import Home from './pages/Home'
import Login from './pages/Login'
import Cadastro from './pages/Cadastro'
import Dashboard from './pages/Dashboard'
import Tarefas from './pages/Tarefas'
import Calendario from './pages/Calendario'
import Financas from './pages/Financas'
import Perfil from './pages/Perfil'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/cadastro" element={<Cadastro />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/tarefas" element={<Tarefas />} />
      <Route path="/calendario" element={<Calendario />} />
      <Route path="/financas" element={<Financas />} />
      <Route path="/perfil" element={<Perfil />} />
      <Route path="*" element={<Home />} />
    </Routes>
  )
}

export default App