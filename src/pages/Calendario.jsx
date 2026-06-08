import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function Calendario() {
  const [currentViewDate, setCurrentViewDate] = useState(new Date());
  const [feriados, setFeriados] = useState([]);
  const [selectedDate, setSelectedDate] = useState(null);

  useEffect(() => {
    carregarFeriados(currentViewDate.getFullYear());
  }, [currentViewDate.getFullYear()]);

  async function carregarFeriados(ano) {
    try {
      const response = await fetch(
        `https://brasilapi.com.br/api/feriados/v1/${ano}`
      );

      const data = await response.json();
      setFeriados(data);
    } catch (error) {
      console.error(error);
      setFeriados([]);
    }
  }

  function mudarMes(direcao) {
    const novaData = new Date(currentViewDate);
    novaData.setMonth(novaData.getMonth() + direcao);
    setCurrentViewDate(novaData);
  }

  const year = currentViewDate.getFullYear();
  const month = currentViewDate.getMonth();

  const firstDay = new Date(year, month, 1).getDay();
  const lastDate = new Date(year, month + 1, 0).getDate();

  const hoje = new Date();

  function buscarFeriado(dia) {
    const data = `${year}-${String(month + 1).padStart(
      2,
      "0"
    )}-${String(dia).padStart(2, "0")}`;

    return feriados.find((f) => f.date === data);
  }

  const dias = [];

  for (let i = 0; i < firstDay; i++) {
    dias.push(
      <div
        key={`empty-${i}`}
        style={{
          minHeight: "100px",
        }}
      />
    );
  }

  for (let dia = 1; dia <= lastDate; dia++) {
    const feriado = buscarFeriado(dia);

    const dataAtual = new Date(year, month, dia);

    const ehHoje =
      dia === hoje.getDate() &&
      month === hoje.getMonth() &&
      year === hoje.getFullYear();

    const selecionado =
      selectedDate &&
      selectedDate.toDateString() === dataAtual.toDateString();

    dias.push(
      <div
        key={dia}
        onClick={() => setSelectedDate(dataAtual)}
        style={{
          minHeight: "100px",
          background: selecionado
            ? "#8b5cf6"
            : feriado
            ? "#312e81"
            : "#1e293b",
          border: ehHoje
            ? "2px solid #8b5cf6"
            : "1px solid #334155",
          borderRadius: "15px",
          padding: "12px",
          cursor: "pointer",
          position: "relative",
          transition: "0.3s",
          color: "white",
          fontWeight: ehHoje ? "bold" : "normal",
        }}
      >
        <span>{dia}</span>

        {feriado && (
          <span
            style={{
              position: "absolute",
              top: "10px",
              right: "10px",
              fontSize: "18px",
            }}
          >
            🎉
          </span>
        )}
      </div>
    );
  }

  const feriadoSelecionado =
    selectedDate &&
    feriados.find(
      (f) =>
        f.date ===
        `${selectedDate.getFullYear()}-${String(
          selectedDate.getMonth() + 1
        ).padStart(2, "0")}-${String(
          selectedDate.getDate()
        ).padStart(2, "0")}`
    );

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #0f172a, #1e1b4b)",
        color: "white",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* HEADER */}
      <header
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "20px 50px",
          borderBottom: "1px solid rgba(255,255,255,0.1)",
        }}
      >
        <h2
          style={{
            color: "#8b5cf6",
            fontSize: "2rem",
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
            display: "flex",
            gap: "15px",
          }}
        >
          <Link to="/login">
            <button
              style={{
                padding: "10px 20px",
                borderRadius: "10px",
                border: "none",
                background: "#334155",
                color: "white",
                cursor: "pointer",
              }}
            >
              Entrar
            </button>
          </Link>

          <Link to="/cadastro">
            <button
              style={{
                padding: "10px 20px",
                borderRadius: "10px",
                border: "none",
                background: "#8b5cf6",
                color: "white",
                fontWeight: "bold",
                cursor: "pointer",
              }}
            >
              Criar Conta
            </button>
          </Link>
        </div>
      </header>

      {/* CONTEÚDO */}
      <main
        style={{
          flex: 1,
          padding: "40px",
        }}
      >
        <div
          style={{
            maxWidth: "1200px",
            margin: "0 auto",
            background: "#0f172a",
            borderRadius: "25px",
            padding: "30px",
            border: "1px solid #334155",
          }}
        >
          {/* MÊS */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: "30px",
            }}
          >
            <button
              onClick={() => mudarMes(-1)}
              style={{
                background: "#8b5cf6",
                border: "none",
                color: "white",
                padding: "10px 15px",
                borderRadius: "10px",
                cursor: "pointer",
              }}
            >
              ❮
            </button>

            <h1
              style={{
                textTransform: "capitalize",
                fontSize: "2rem",
              }}
            >
              {currentViewDate.toLocaleDateString("pt-BR", {
                month: "long",
                year: "numeric",
              })}
            </h1>

            <button
              onClick={() => mudarMes(1)}
              style={{
                background: "#8b5cf6",
                border: "none",
                color: "white",
                padding: "10px 15px",
                borderRadius: "10px",
                cursor: "pointer",
              }}
            >
              ❯
            </button>
          </div>

          {/* DIAS DA SEMANA */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(7, 1fr)",
              marginBottom: "15px",
              textAlign: "center",
              fontWeight: "bold",
              color: "#cbd5e1",
            }}
          >
            <div>Dom</div>
            <div>Seg</div>
            <div>Ter</div>
            <div>Qua</div>
            <div>Qui</div>
            <div>Sex</div>
            <div>Sáb</div>
          </div>

          {/* CALENDÁRIO */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(7, 1fr)",
              gap: "10px",
            }}
          >
            {dias}
          </div>

          {/* INFORMAÇÕES DA DATA */}
          {selectedDate && (
            <div
              style={{
                marginTop: "30px",
                background: "#1e293b",
                padding: "25px",
                borderRadius: "20px",
              }}
            >
              <h2>
                {selectedDate.toLocaleDateString("pt-BR")}
              </h2>

              {feriadoSelecionado ? (
                <>
                  <h3
                    style={{
                      color: "#a78bfa",
                    }}
                  >
                    🎉 {feriadoSelecionado.name}
                  </h3>

                  <p>
                    Esta data é um feriado nacional.
                  </p>
                </>
              ) : (
                <p>
                  Nenhum feriado cadastrado para esta data.
                </p>
              )}
            </div>
          )}
        </div>
      </main>

      {/* FOOTER */}
      <footer
        style={{
          textAlign: "center",
          padding: "20px",
          borderTop: "1px solid rgba(255,255,255,0.1)",
          color: "#94a3b8",
        }}
      >
        © 2026 TaskFlow — Organize sua vida com eficiência.
      </footer>
    </div>
  );
}

export default Calendario;