import { Link } from 'react-router-dom'

function Home() {
  return (
    <div className="hero-page">
      <header className="hero-header">
        <div>
          <h1>TaskFlow</h1>
          <p className="section-subtitle">
            Um hub completo para seus eventos, tarefas e finanças.
          </p>
        </div>

        <nav className="hero-nav">
          <Link to="/">Home</Link>
          <Link to="/calendario">Calendário</Link>
          <Link to="/tarefas">Tarefas</Link>
          <Link to="/financas">Finanças</Link>
        </nav>

        <div className="hero-actions">
          <Link to="/login" className="button-secondary">
            Entrar
          </Link>
          <Link to="/cadastro" className="button-primary">
            Criar Conta
          </Link>
        </div>
      </header>

      <section className="hero-intro">
        <div className="hero-copy">
          <h1>Organize a sua rotina com clareza e foco.</h1>
          <p>
            Agenda, tarefas e controle financeiro reunidos em uma interface elegante e intuitiva.
            Ganhe mais tempo e menos estresse no seu dia a dia.
          </p>

          <div className="hero-actions">
            <Link to="/cadastro" className="button-primary">
              Começar Gratuitamente
            </Link>
            <Link to="/calendario" className="button-secondary">
              Ver Calendário
            </Link>
          </div>
        </div>

        <div className="features-grid">
          <Link to="/calendario" className="feature-card">
            <h3>📅 Calendário</h3>
            <p>Visualize seus compromissos e datas importantes em um só lugar.</p>
          </Link>

          <Link to="/tarefas" className="feature-card">
            <h3>✅ Tarefas</h3>
            <p>Planeje seu trabalho e conclua suas metas com mais produtividade.</p>
          </Link>

          <Link to="/financas" className="feature-card">
            <h3>💰 Finanças</h3>
            <p>Controle receitas, despesas e saldo sem complicação.</p>
          </Link>

          <Link to="/dashboard" className="feature-card">
            <h3>📊 Dashboard</h3>
            <p>Tenha uma visão geral do seu progresso com resumos rápidos.</p>
          </Link>
        </div>
      </section>

      <footer className="footer-site">
        © 2026 TaskFlow — Organize sua vida com eficiência.
      </footer>
    </div>
  )
}

export default Home
