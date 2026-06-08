import Layout from '../components/Layout'

function Dashboard() {
  return (
    <Layout>
      <h1>Dashboard</h1>

      <br />

      <div
        style={{
          display: 'grid',
          gridTemplateColumns:
            'repeat(auto-fit, minmax(250px,1fr))',
          gap: '20px'
        }}
      >
        <div
          style={{
            background: '#1e293b',
            padding: '20px',
            borderRadius: '12px'
          }}
        >
          <h3>📅 Eventos</h3>
          <p>0 eventos</p>
        </div>

        <div
          style={{
            background: '#1e293b',
            padding: '20px',
            borderRadius: '12px'
          }}
        >
          <h3>✅ Tarefas</h3>
          <p>0 tarefas</p>
        </div>

        <div
          style={{
            background: '#1e293b',
            padding: '20px',
            borderRadius: '12px'
          }}
        >
          <h3>💰 Saldo</h3>
          <p>R$ 0,00</p>
        </div>
      </div>
    </Layout>
  )
}

export default Dashboard