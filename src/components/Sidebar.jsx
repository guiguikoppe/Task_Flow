import { Link } from 'react-router-dom'

function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-logo">TaskFlow</div>
      <nav className="sidebar-nav">
        <Link to="/dashboard" className="sidebar-link">
          🏠 Dashboard
        </Link>
        <Link to="/calendario" className="sidebar-link">
          📅 Calendário
        </Link>
        <Link to="/tarefas" className="sidebar-link">
          ✅ Tarefas
        </Link>
        <Link to="/financas" className="sidebar-link">
          💰 Finanças
        </Link>
        <Link to="/perfil" className="sidebar-link">
          👤 Perfil
        </Link>
      </nav>
    </aside>
  )
}

export default Sidebar