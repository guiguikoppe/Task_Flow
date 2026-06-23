import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import supabase from '../services/supabase'

function Login() {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [senha, setSenha] = useState('')
  const [loading, setLoading] = useState(false)

  async function entrar() {
    try {
      setLoading(true)

      const { error } = await supabase.auth.signInWithPassword({
        email,
        password: senha
      })

      if (error) {
        alert(error.message)
        return
      }

      navigate('/dashboard')
    } catch (err) {
      alert('Erro ao realizar login')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h1>TaskFlow</h1>
        <p className="section-subtitle">
          Entre na sua conta para continuar gerenciando suas tarefas e finanças.
        </p>

        <div className="form-card" style={{ marginTop: '24px' }}>
          <input
            className="form-input"
            type="email"
            placeholder="E-mail"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <input
            className="form-input"
            type="password"
            placeholder="Senha"
            value={senha}
            onChange={(e) => setSenha(e.target.value)}
          />
          <button className="button-primary" onClick={entrar} disabled={loading}>
            {loading ? 'Entrando...' : 'Entrar'}
          </button>
        </div>

        <p className="label-muted" style={{ marginTop: '20px', textAlign: 'center' }}>
          Não possui conta?{' '}
          <Link to="/cadastro" style={{ color: 'var(--accent)' }}>
            Cadastre-se
          </Link>
        </p>
      </div>
    </div>
  )
}

export default Login
