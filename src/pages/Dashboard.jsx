import Layout from '../components/Layout'

function Dashboard() {
  return (
    <Layout>
      <section className="page-panel">
        <div className="section-heading">
          <div>
            <h2>Dashboard</h2>
            <p className="section-subtitle">
              Visão rápida dos principais indicadores do seu fluxo.
            </p>
          </div>
        </div>

        <div className="stats-grid">
          <div className="stat-card">
            <h3>📅 Eventos</h3>
            <strong>0</strong>
            <p className="label-muted">Nenhum evento agendado no momento.</p>
          </div>

          <div className="stat-card">
            <h3>✅ Tarefas</h3>
            <strong>0</strong>
            <p className="label-muted">Sem tarefas ativas hoje.</p>
          </div>

          <div className="stat-card">
            <h3>💰 Saldo</h3>
            <strong>R$ 0,00</strong>
            <p className="label-muted">Saldo atual registrado no sistema.</p>
          </div>
        </div>
      </section>
    </Layout>
  )
}

export default Dashboard
