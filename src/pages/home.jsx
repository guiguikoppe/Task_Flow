import { Link } from 'react-router-dom'

function Home() {
  return (
    <div
      style={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #0f172a, #1e1b4b)',
        color: 'white',
        display: 'flex',
        flexDirection: 'column'
      }}
    >
      {/* HEADER */}
      <header
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '20px 50px',
          borderBottom: '1px solid rgba(255,255,255,0.1)'
        }}
      >
        <h2
          style={{
            color: '#8b5cf6',
            fontSize: '2rem'
          }}
        >
          TaskFlow
        </h2>

        <nav
          style={{
            display: 'flex',
            gap: '30px'
          }}
        >
          <Link
            to="/"
            style={{
              color: 'white',
              textDecoration: 'none'
            }}
          >
            Home
          </Link>

          <Link
            to="/calendario"
            style={{
              color: 'white',
              textDecoration: 'none'
            }}
          >
            Calendário
          </Link>

          <Link
            to="/tarefas"
            style={{
              color: 'white',
              textDecoration: 'none'
            }}
          >
            Tarefas
          </Link>

          <Link
            to="/financas"
            style={{
              color: 'white',
              textDecoration: 'none'
            }}
          >
            Finanças
          </Link>
        </nav>

        <div
          style={{
            display: 'flex',
            gap: '15px'
          }}
        >
          <Link to="/login">
            <button
              style={{
                padding: '10px 20px',
                borderRadius: '10px',
                border: 'none',
                background: '#334155',
                color: 'white'
              }}
            >
              Entrar
            </button>
          </Link>

          <Link to="/cadastro">
            <button
              style={{
                padding: '10px 20px',
                borderRadius: '10px',
                border: 'none',
                background: '#8b5cf6',
                color: 'white',
                fontWeight: 'bold'
              }}
            >
              Criar Conta
            </button>
          </Link>
        </div>
      </header>

      {/* HERO */}
      <main
        style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          textAlign: 'center',
          padding: '40px'
        }}
      >
        <h1
          style={{
            fontSize: '4.5rem',
            maxWidth: '1000px',
            marginBottom: '20px'
          }}
        >
          Organize sua vida com o TaskFlow
        </h1>

        <p
          style={{
            maxWidth: '700px',
            fontSize: '1.2rem',
            color: '#cbd5e1',
            marginBottom: '40px'
          }}
        >
          Calendário inteligente, gerenciamento de tarefas,
          anotações e controle financeiro em um único lugar.
        </p>

        <div
          style={{
            display: 'flex',
            gap: '20px',
            flexWrap: 'wrap'
          }}
        >
          <Link to="/cadastro">
            <button
              style={{
                padding: '15px 30px',
                borderRadius: '12px',
                border: 'none',
                background: '#8b5cf6',
                color: 'white',
                fontWeight: 'bold',
                fontSize: '1rem'
              }}
            >
              Começar Gratuitamente
            </button>
          </Link>

          <Link to="/calendario">
            <button
              style={{
                padding: '15px 30px',
                borderRadius: '12px',
                border: '1px solid #475569',
                background: 'transparent',
                color: 'white',
                fontSize: '1rem'
              }}
            >
              Ver Calendário
            </button>
          </Link>
        </div>

        {/* CARDS */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns:
              'repeat(auto-fit, minmax(250px, 1fr))',
            gap: '25px',
            width: '100%',
            maxWidth: '1200px',
            marginTop: '80px'
          }}
        >
          <Link
            to="/calendario"
            style={{ textDecoration: 'none', color: 'white' }}
          >
            <div
              style={{
                background: '#1e293b',
                padding: '25px',
                borderRadius: '20px'
              }}
            >
              <h3>📅 Calendário</h3>
              <p>
                Organize eventos, compromissos e datas importantes.
              </p>
            </div>
          </Link>

          <Link
            to="/tarefas"
            style={{ textDecoration: 'none', color: 'white' }}
          >
            <div
              style={{
                background: '#1e293b',
                padding: '25px',
                borderRadius: '20px'
              }}
            >
              <h3>✅ Tarefas</h3>
              <p>
                Crie listas, metas e acompanhe seu progresso.
              </p>
            </div>
          </Link>

          <Link
            to="/financas"
            style={{ textDecoration: 'none', color: 'white' }}
          >
            <div
              style={{
                background: '#1e293b',
                padding: '25px',
                borderRadius: '20px'
              }}
            >
              <h3>💰 Finanças</h3>
              <p>
                Controle receitas, despesas e economias.
              </p>
            </div>
          </Link>

          <Link
            to="/dashboard"
            style={{ textDecoration: 'none', color: 'white' }}
          >
            <div
              style={{
                background: '#1e293b',
                padding: '25px',
                borderRadius: '20px'
              }}
            >
              <h3>📊 Dashboard</h3>
              <p>
                Veja tudo o que importa em um só lugar.
              </p>
            </div>
          </Link>
        </div>
      </main>

      {/* FOOTER */}
      <footer
        style={{
          textAlign: 'center',
          padding: '20px',
          borderTop: '1px solid rgba(255,255,255,0.1)',
          color: '#94a3b8'
        }}
      >
        © 2026 TaskFlow — Organize sua vida com eficiência.
      </footer>
    </div>
  )
}

export default Home