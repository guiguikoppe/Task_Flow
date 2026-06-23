import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import supabase from '../services/supabase'

function Cadastro() {
  const navigate = useNavigate()
  const [nome, setNome] = useState('')
  const [email, setEmail] = useState('')
  const [senha, setSenha] = useState('')
  const [loading, setLoading] = useState(false)

  async function cadastrar() {
    if (!nome || !email || !senha) {
      alert('Preencha todos os campos')
      return
    }

    try {
      setLoading(true)
      const { data, error } = await supabase.auth.signUp({
        email,
        password: senha
      })

      if (error) {
        alert(error.message)
        return
      }

      if (data.user) {
        const { error: perfilError } = await supabase
          .from('usuarios')
          .insert({
            id: data.user.id,
            nome,
            email
          })

        if (perfilError) {
          alert(perfilError.message)
          return
        }
      }

      alert('Conta criada com sucesso!')
      navigate('/login')
    } catch (err) {
      alert('Erro ao criar conta')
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
          Crie sua conta e comece a usar o TaskFlow imediatamente.
        </p>

        <div className="form-card" style={{ marginTop: '24px' }}>
          <input
            className="form-input"
            type="text"
            placeholder="Nome"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
          />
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
          <button className="button-primary" onClick={cadastrar} disabled={loading}>
            {loading ? 'Criando conta...' : 'Criar Conta'}
          </button>
        </div>

        <p className="label-muted" style={{ marginTop: '20px', textAlign: 'center' }}>
          Já possui conta?{' '}
          <Link to="/login" style={{ color: 'var(--accent)' }}>
            Entrar
          </Link>
        </p>
      </div>
    </div>
  )
}

export default Cadastro
