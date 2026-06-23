import Layout from '../components/Layout'

function Perfil() {
  return (
    <Layout>
      <section className="page-panel">
        <div className="section-heading">
          <div>
            <h2>Perfil</h2>
            <p className="section-subtitle">
              Informações do usuário e configurações de conta.
            </p>
          </div>
        </div>

        <div className="stats-grid">
          <div className="stat-card">
            <h3>Nome</h3>
            <strong>Usuário TaskFlow</strong>
            <p className="label-muted">Personalize seu perfil depois de logar.</p>
          </div>
          <div className="stat-card">
            <h3>E-mail</h3>
            <strong>usuario@exemplo.com</strong>
            <p className="label-muted">Último acesso não disponível no modo demo.</p>
          </div>
        </div>
      </section>
    </Layout>
  )
}

export default Perfil
