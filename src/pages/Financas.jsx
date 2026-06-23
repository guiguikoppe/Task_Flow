import { useEffect, useMemo, useState } from 'react'
import Layout from '../components/Layout'
import supabase from '../services/supabase'

const TABLE_NAME = 'transacoes'

const initialForm = {
  descricao: '',
  valor: '',
  tipo: 'despesa',
  data: new Date().toISOString().slice(0, 10)
}

function Financas() {
  const [transacoes, setTransacoes] = useState([])
  const [form, setForm] = useState(initialForm)
  const [editingId, setEditingId] = useState(null)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    carregarTransacoes()
  }, [])

  async function carregarTransacoes() {
    const {
      data: { user }
    } = await supabase.auth.getUser()

    if (!user) {
      setTransacoes([])
      return
    }

    const { data, error } = await supabase
      .from(TABLE_NAME)
      .select('*')
      .eq('usuario_id', user.id)
      .order('data', { ascending: false })

    if (error) {
      console.error(error)
      alert('Erro ao carregar transações')
      return
    }

    setTransacoes(data || [])
  }

  async function salvarTransacao() {
    if (!form.descricao.trim() || !form.valor) {
      alert('Preencha descrição e valor')
      return
    }

    const valorNumerico = Number(form.valor)

    if (Number.isNaN(valorNumerico)) {
      alert('Valor inválido')
      return
    }

    setLoading(true)

    try {
      const {
        data: { user }
      } = await supabase.auth.getUser()

      if (!user) {
        alert('Faça login para salvar transações')
        return
      }

      const payload = {
        usuario_id: user.id,
        descricao: form.descricao,
        valor: valorNumerico,
        tipo: form.tipo,
        data: form.data
      }

      const query = editingId
        ? supabase.from(TABLE_NAME).update(payload).eq('id', editingId)
        : supabase.from(TABLE_NAME).insert(payload)

      const { error } = await query

      if (error) {
        console.error(error)
        alert('Erro ao salvar transação')
        return
      }

      await carregarTransacoes()
      cancelarEdicao()
    } finally {
      setLoading(false)
    }
  }

  function cancelarEdicao() {
    setEditingId(null)
    setForm(initialForm)
  }

  function editarTransacao(item) {
    setEditingId(item.id)
    setForm({
      descricao: item.descricao || '',
      valor: item.valor?.toString() || '',
      tipo: item.tipo || 'despesa',
      data: item.data || new Date().toISOString().slice(0, 10)
    })
  }

  async function excluirTransacao(id) {
    const confirmar = window.confirm('Remover esta transação?')
    if (!confirmar) return

    const { error } = await supabase
      .from(TABLE_NAME)
      .delete()
      .eq('id', id)

    if (error) {
      console.error(error)
      alert('Erro ao remover transação')
      return
    }

    await carregarTransacoes()
  }

  const totalReceitas = useMemo(
    () =>
      transacoes
        .filter((item) => item.tipo === 'receita')
        .reduce((total, item) => total + Number(item.valor || 0), 0),
    [transacoes]
  )

  const totalDespesas = useMemo(
    () =>
      transacoes
        .filter((item) => item.tipo === 'despesa')
        .reduce((total, item) => total + Number(item.valor || 0), 0),
    [transacoes]
  )

  const saldo = totalReceitas - totalDespesas

  return (
    <Layout>
      <section className="page-panel">
        <div className="section-heading">
          <div>
            <h2>Finanças</h2>
            <p className="section-subtitle">
              Cadastre, edite e acompanhe suas despesas e receitas.
            </p>
          </div>
          <button className="button-secondary" onClick={cancelarEdicao}>
            Nova transação
          </button>
        </div>

        <div className="stats-grid">
          <div className="stat-card">
            <h3>Receitas</h3>
            <strong>R$ {totalReceitas.toFixed(2).replace('.', ',')}</strong>
          </div>
          <div className="stat-card">
            <h3>Despesas</h3>
            <strong>R$ {totalDespesas.toFixed(2).replace('.', ',')}</strong>
          </div>
          <div className="stat-card">
            <h3>Saldo</h3>
            <strong>R$ {saldo.toFixed(2).replace('.', ',')}</strong>
          </div>
        </div>

        <div className="panel-card" style={{ marginTop: '32px' }}>
          <div className="section-heading">
            <div>
              <h3>{editingId ? 'Editar transação' : 'Nova transação'}</h3>
              <p className="label-muted">
                Use o formulário abaixo para gerenciar seus lançamentos.
              </p>
            </div>
          </div>

          <div className="form-card">
            <input
              className="form-input"
              type="text"
              placeholder="Descrição"
              value={form.descricao}
              onChange={(e) => setForm({ ...form, descricao: e.target.value })}
            />
            <input
              className="form-input"
              type="number"
              step="0.01"
              placeholder="Valor"
              value={form.valor}
              onChange={(e) => setForm({ ...form, valor: e.target.value })}
            />
            <div style={{ display: 'grid', gap: '16px', gridTemplateColumns: '1fr 1fr' }}>
              <select
                className="form-select"
                value={form.tipo}
                onChange={(e) => setForm({ ...form, tipo: e.target.value })}
              >
                <option value="despesa">Despesa</option>
                <option value="receita">Receita</option>
              </select>
              <input
                className="form-input"
                type="date"
                value={form.data}
                onChange={(e) => setForm({ ...form, data: e.target.value })}
              />
            </div>

            <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', marginTop: '16px' }}>
              <button className="button-primary" onClick={salvarTransacao} disabled={loading}>
                {loading
                  ? 'Salvando...'
                  : editingId
                  ? 'Atualizar transação'
                  : 'Salvar transação'}
              </button>
              {editingId && (
                <button className="button-secondary" onClick={cancelarEdicao}>
                  Cancelar edição
                </button>
              )}
            </div>
          </div>
        </div>

        <div className="panel-card" style={{ marginTop: '32px' }}>
          <div className="section-heading">
            <div>
              <h3>Histórico de transações</h3>
              <p className="label-muted">
                Clique em editar para ajustar ou excluir qualquer lançamento.
              </p>
            </div>
          </div>

          {transacoes.length === 0 ? (
            <p className="label-muted">Nenhuma transação registrada.</p>
          ) : (
            <div className="task-board">
              {transacoes.map((item) => (
                <div key={item.id} className="task-card">
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'flex-start',
                      gap: '16px',
                      flexWrap: 'wrap'
                    }}
                  >
                    <div>
                      <h3>{item.descricao}</h3>
                      <p className="label-muted">{item.data}</p>
                      <p className="label-muted" style={{ marginTop: '8px' }}>
                        Tipo: {item.tipo}
                      </p>
                    </div>
                    <div
                      style={{
                        display: 'flex',
                        gap: '12px',
                        flexWrap: 'wrap',
                        alignItems: 'center'
                      }}
                    >
                      <strong
                        style={{
                          color: item.tipo === 'receita' ? '#4ade80' : '#f97316'
                        }}
                      >
                        {item.tipo === 'receita' ? '+' : '-'} R$ {Number(item.valor).toFixed(2).replace('.', ',')}
                      </strong>
                      <button className="action-button" onClick={() => editarTransacao(item)}>
                        Editar
                      </button>
                      <button className="action-button" onClick={() => excluirTransacao(item.id)}>
                        Excluir
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </Layout>
  )
}

export default Financas
