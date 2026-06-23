import { useEffect, useState } from 'react'
import Layout from '../components/Layout'
import supabase from '../services/supabase'

function Tarefas() {
  const [titulo, setTitulo] = useState('')
  const [descricao, setDescricao] = useState('')
  const [prioridade, setPrioridade] = useState('media')
  const [dataVencimento, setDataVencimento] = useState('')
  const [tarefas, setTarefas] = useState([])

  useEffect(() => {
    carregarTarefas()
  }, [])

  async function carregarTarefas() {
    const {
      data: { user }
    } = await supabase.auth.getUser()

    if (!user) return

    const { data, error } = await supabase
      .from('tarefas')
      .select('*')
      .eq('usuario_id', user.id)
      .order('created_at', { ascending: false })

    if (!error) {
      setTarefas(data || [])
    }
  }

  async function adicionarTarefa() {
    if (!titulo.trim()) {
      alert('Digite um título.')
      return
    }

    const {
      data: { user }
    } = await supabase.auth.getUser()

    if (!user) return

    const { error } = await supabase.from('tarefas').insert({
      usuario_id: user.id,
      titulo,
      descricao,
      prioridade,
      data_vencimento: dataVencimento || null,
      status: 'pendente'
    })

    if (error) {
      alert(error.message)
      return
    }

    setTitulo('')
    setDescricao('')
    setPrioridade('media')
    setDataVencimento('')
    carregarTarefas()
  }

  async function alterarStatus(id, status) {
    await supabase
      .from('tarefas')
      .update({ status })
      .eq('id', id)

    carregarTarefas()
  }

  async function excluirTarefa(id) {
    const confirmar = window.confirm('Deseja excluir esta tarefa?')
    if (!confirmar) return

    await supabase
      .from('tarefas')
      .delete()
      .eq('id', id)

    carregarTarefas()
  }

  function corPrioridade(prioridade) {
    switch (prioridade) {
      case 'alta':
        return '#ef4444'
      case 'media':
        return '#f59e0b'
      default:
        return '#22c55e'
    }
  }

  function renderizarTarefas(status) {
    const lista = tarefas.filter((tarefa) => tarefa.status === status)

    if (lista.length === 0) {
      return <p className="label-muted">Nenhuma tarefa nesta coluna.</p>
    }

    return lista.map((tarefa) => (
      <div key={tarefa.id} className="task-card">
        <h3>{tarefa.titulo}</h3>

        {tarefa.descricao && (
          <p className="label-muted">{tarefa.descricao}</p>
        )}

        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginTop: '12px' }}>
          <span
            className="status-pill"
            style={{ background: corPrioridade(tarefa.prioridade), color: '#000' }}
          >
            {tarefa.prioridade}
          </span>

          {tarefa.data_vencimento && (
            <span className="label-muted">📅 {tarefa.data_vencimento}</span>
          )}
        </div>

        <footer>
          {status === 'pendente' && (
            <button className="action-button" onClick={() => alterarStatus(tarefa.id, 'andamento')}>
              Iniciar
            </button>
          )}

          {status === 'andamento' && (
            <button className="action-button" onClick={() => alterarStatus(tarefa.id, 'concluida')}>
              Concluir
            </button>
          )}

          {status === 'concluida' && (
            <button className="action-button" onClick={() => alterarStatus(tarefa.id, 'pendente')}>
              Reabrir
            </button>
          )}

          <button className="action-button" onClick={() => excluirTarefa(tarefa.id)}>
            Excluir
          </button>
        </footer>
      </div>
    ))
  }

  return (
    <Layout>
      <section className="page-panel">
        <div className="section-heading">
          <div>
            <h2>Tarefas</h2>
            <p className="section-subtitle">
              Gerencie suas tarefas em um painel claro e funcional.
            </p>
          </div>
        </div>

        <div className="panel-card">
          <div className="section-heading">
            <div>
              <h3>Adicionar nova tarefa</h3>
              <p className="label-muted">
                Use o formulário abaixo para criar uma tarefa rapidamente.
              </p>
            </div>
          </div>

          <div className="form-card">
            <input
              className="form-input"
              type="text"
              placeholder="Título"
              value={titulo}
              onChange={(e) => setTitulo(e.target.value)}
            />
            <textarea
              className="form-textarea"
              placeholder="Descrição"
              value={descricao}
              onChange={(e) => setDescricao(e.target.value)}
            />
            <select
              className="form-select"
              value={prioridade}
              onChange={(e) => setPrioridade(e.target.value)}
            >
              <option value="baixa">Baixa</option>
              <option value="media">Média</option>
              <option value="alta">Alta</option>
            </select>
            <input
              className="form-input"
              type="date"
              value={dataVencimento}
              onChange={(e) => setDataVencimento(e.target.value)}
            />
            <button className="button-primary" onClick={adicionarTarefa}>
              Adicionar tarefa
            </button>
          </div>
        </div>

        <div className="task-columns" style={{ marginTop: '32px' }}>
          <div className="panel-card">
            <h3>📋 Pendentes</h3>
            {renderizarTarefas('pendente')}
          </div>
          <div className="panel-card">
            <h3>⚙️ Em andamento</h3>
            {renderizarTarefas('andamento')}
          </div>
          <div className="panel-card">
            <h3>✅ Concluídas</h3>
            {renderizarTarefas('concluida')}
          </div>
        </div>
      </section>
    </Layout>
  )
}

export default Tarefas
