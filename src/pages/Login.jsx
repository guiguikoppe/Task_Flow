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

      const { error } =
        await supabase.auth.signInWithPassword({
          email,
          password: senha
        })

      if (error) {
        alert(error.message)
        return
      }

      navigate('/home')
    } catch (err) {
      alert('Erro ao realizar login')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div
      style={{
        minHeight: '100vh',
        background:
          'linear-gradient(135deg, #0f172a, #1e1b4b)',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        padding: '20px'
      }}
    >
      <div
        style={{
          width: '100%',
          maxWidth: '420px',
          background: '#1e293b',
          padding: '40px',
          borderRadius: '20px',
          border: '1px solid #334155'
        }}
      >
        <h1
          style={{
            textAlign: 'center',
            color: '#8b5cf6',
            marginBottom: '10px'
          }}
        >
          TaskFlow
        </h1>

        <p
          style={{
            textAlign: 'center',
            color: '#94a3b8',
            marginBottom: '30px'
          }}
        >
          Entre na sua conta
        </p>

        <input
          type="email"
          placeholder="E-mail"
          value={email}
          onChange={(e) =>
            setEmail(e.target.value)
          }
          style={inputStyle}
        />

        <input
          type="password"
          placeholder="Senha"
          value={senha}
          onChange={(e) =>
            setSenha(e.target.value)
          }
          style={inputStyle}
        />

        <button
          onClick={entrar}
          disabled={loading}
          style={buttonStyle}
        >
          {loading
            ? 'Entrando...'
            : 'Entrar'}
        </button>

        <p
          style={{
            textAlign: 'center',
            marginTop: '20px',
            color: '#cbd5e1'
          }}
        >
          Não possui conta?
          <Link
            to="/cadastro"
            style={{
              color: '#8b5cf6',
              marginLeft: '5px'
            }}
          >
            Cadastre-se
          </Link>
        </p>
      </div>
    </div>
  )
}

const inputStyle = {
  width: '100%',
  padding: '12px',
  marginBottom: '15px',
  borderRadius: '10px',
  border: '1px solid #475569',
  background: '#0f172a',
  color: 'white',
  boxSizing: 'border-box'
}

const buttonStyle = {
  width: '100%',
  padding: '12px',
  border: 'none',
  borderRadius: '10px',
  background: '#8b5cf6',
  color: 'white',
  cursor: 'pointer',
  fontWeight: 'bold'
}

export default Login