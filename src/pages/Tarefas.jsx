import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import supabase from "../services/supabase";

function Tarefas() {
  const [titulo, setTitulo] = useState("");
  const [descricao, setDescricao] = useState("");
  const [prioridade, setPrioridade] = useState("media");
  const [dataVencimento, setDataVencimento] = useState("");

  const [tarefas, setTarefas] = useState([]);

  useEffect(() => {
    carregarTarefas();
  }, []);

  async function carregarTarefas() {
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) return;

    const { data, error } = await supabase
      .from("tarefas")
      .select("*")
      .eq("usuario_id", user.id)
      .order("created_at", { ascending: false });

    if (!error) {
      setTarefas(data);
    }
  }

  async function adicionarTarefa() {
    if (!titulo.trim()) {
      alert("Digite um título.");
      return;
    }

    const {
      data: { user },
    } = await supabase.auth.getUser();

    const { error } = await supabase.from("tarefas").insert({
      usuario_id: user.id,
      titulo,
      descricao,
      prioridade,
      data_vencimento: dataVencimento || null,
      status: "pendente",
    });

    if (error) {
      alert(error.message);
      return;
    }

    setTitulo("");
    setDescricao("");
    setPrioridade("media");
    setDataVencimento("");

    carregarTarefas();
  }

  async function alterarStatus(id, status) {
    await supabase
      .from("tarefas")
      .update({ status })
      .eq("id", id);

    carregarTarefas();
  }

  async function excluirTarefa(id) {
    const confirmar = window.confirm(
      "Deseja excluir esta tarefa?"
    );

    if (!confirmar) return;

    await supabase
      .from("tarefas")
      .delete()
      .eq("id", id);

    carregarTarefas();
  }

  function corPrioridade(prioridade) {
    switch (prioridade) {
      case "alta":
        return "#ef4444";

      case "media":
        return "#f59e0b";

      default:
        return "#22c55e";
    }
  }

  function renderizarTarefas(status) {
    return tarefas
      .filter((tarefa) => tarefa.status === status)
      .map((tarefa) => (
        <div
          key={tarefa.id}
          style={{
            background: "#334155",
            padding: "15px",
            borderRadius: "12px",
            marginBottom: "12px",
          }}
        >
          <h3>{tarefa.titulo}</h3>

          {tarefa.descricao && (
            <p
              style={{
                color: "#cbd5e1",
              }}
            >
              {tarefa.descricao}
            </p>
          )}

          <div
            style={{
              display: "flex",
              gap: "10px",
              marginTop: "10px",
              flexWrap: "wrap",
            }}
          >
            <span
              style={{
                background: corPrioridade(
                  tarefa.prioridade
                ),
                padding: "5px 10px",
                borderRadius: "8px",
                fontSize: "0.8rem",
              }}
            >
              {tarefa.prioridade}
            </span>

            {tarefa.data_vencimento && (
              <span>
                📅 {tarefa.data_vencimento}
              </span>
            )}
          </div>

          <div
            style={{
              display: "flex",
              gap: "10px",
              marginTop: "15px",
              flexWrap: "wrap",
            }}
          >
            {status === "pendente" && (
              <button
                onClick={() =>
                  alterarStatus(
                    tarefa.id,
                    "andamento"
                  )
                }
              >
                Iniciar
              </button>
            )}

            {status === "andamento" && (
              <button
                onClick={() =>
                  alterarStatus(
                    tarefa.id,
                    "concluida"
                  )
                }
              >
                Concluir
              </button>
            )}

            {status === "concluida" && (
              <button
                onClick={() =>
                  alterarStatus(
                    tarefa.id,
                    "pendente"
                  )
                }
              >
                Reabrir
              </button>
            )}

            <button
              onClick={() =>
                excluirTarefa(tarefa.id)
              }
            >
              Excluir
            </button>
          </div>
        </div>
      ));
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(135deg, #0f172a, #1e1b4b)",
        color: "white",
      }}
    >
      {/* HEADER */}
      <header
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "20px 50px",
          borderBottom:
            "1px solid rgba(255,255,255,0.1)",
        }}
      >
        <h2
          style={{
            color: "#8b5cf6",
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

      </header>

      {/* CONTEÚDO */}
      <main
        style={{
          maxWidth: "1400px",
          margin: "0 auto",
          padding: "40px",
        }}
      >
        <h1
          style={{
            marginBottom: "30px",
          }}
        >
          Gerenciador de Tarefas
        </h1>

        {/* FORM */}
        <div
          style={{
            background: "#1e293b",
            padding: "25px",
            borderRadius: "20px",
            marginBottom: "40px",
          }}
        >
          <h2>Nova Tarefa</h2>

          <input
            type="text"
            placeholder="Título"
            value={titulo}
            onChange={(e) =>
              setTitulo(e.target.value)
            }
            style={inputStyle}
          />

          <textarea
            placeholder="Descrição"
            value={descricao}
            onChange={(e) =>
              setDescricao(e.target.value)
            }
            style={{
              ...inputStyle,
              minHeight: "100px",
            }}
          />

          <select
            value={prioridade}
            onChange={(e) =>
              setPrioridade(e.target.value)
            }
            style={inputStyle}
          >
            <option value="baixa">
              Baixa
            </option>
            <option value="media">
              Média
            </option>
            <option value="alta">
              Alta
            </option>
          </select>

          <input
            type="date"
            value={dataVencimento}
            onChange={(e) =>
              setDataVencimento(e.target.value)
            }
            style={inputStyle}
          />

          <button
            onClick={adicionarTarefa}
            style={{
              background: "#8b5cf6",
              color: "white",
              border: "none",
              padding: "12px 25px",
              borderRadius: "10px",
              cursor: "pointer",
            }}
          >
            Adicionar Tarefa
          </button>
        </div>

        {/* KANBAN */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns:
              "repeat(3, 1fr)",
            gap: "25px",
          }}
        >
          <div>
            <h2>📋 Pendentes</h2>
            {renderizarTarefas("pendente")}
          </div>

          <div>
            <h2>⚙️ Em Andamento</h2>
            {renderizarTarefas("andamento")}
          </div>

          <div>
            <h2>✅ Concluídas</h2>
            {renderizarTarefas("concluida")}
          </div>
        </div>
      </main>
    </div>
  );
}

const inputStyle = {
  width: "100%",
  padding: "12px",
  marginBottom: "15px",
  borderRadius: "10px",
  border: "1px solid #475569",
  background: "#0f172a",
  color: "white",
  boxSizing: "border-box",
};

export default Tarefas;