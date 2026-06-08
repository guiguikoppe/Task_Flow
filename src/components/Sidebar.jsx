import { Link } from 'react-router-dom'

function Sidebar() {
  return (
    <aside
      style={{
        width: '250px',
        background: '#111827',
        height: '100vh',
        padding: '20px'
      }}
    >
      <h2 style={{ marginBottom: '40px' }}>
        TaskFlow
      </h2>

      <nav
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '20px'
        }}
      >
        <Link to="/dashboard">🏠 Dashboard</Link>

        <Link to="/calendario">📅 Calendário</Link>

        <Link to="/tarefas">✅ Tarefas</Link>

        <Link to="/financas">💰 Finanças</Link>

        <Link to="/perfil">👤 Perfil</Link>
        
      </nav>
    </aside>
  )
}

export default Sidebar