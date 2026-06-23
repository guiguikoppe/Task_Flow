import { useEffect, useState } from 'react'
import Layout from '../components/Layout'

function Calendario() {
  const [currentViewDate, setCurrentViewDate] = useState(new Date())
  const [feriados, setFeriados] = useState([])
  const [selectedDate, setSelectedDate] = useState(null)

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
        `${selectedDate.getFullYear()}-${String(selectedDate.getMonth() + 1).padStart(2, '0')}-${String(selectedDate.getDate()).padStart(2, '0')}`
    );

  return (
    <Layout>
      <section className="page-panel">
        <div className="section-heading">
          <div>
            <h2>Calendário</h2>
            <p className="section-subtitle">
              Veja feriados e selecione dias diretamente no calendário.
            </p>
          </div>
        </div>

        <div className="panel-card">
          <div className="calendar-toolbar">
            <button className="button-secondary" onClick={() => mudarMes(-1)}>
              ❮
            </button>
            <h3 style={{ margin: 0, textTransform: 'capitalize' }}>
              {currentViewDate.toLocaleDateString('pt-BR', {
                month: 'long',
                year: 'numeric'
              })}
            </h3>
            <button className="button-secondary" onClick={() => mudarMes(1)}>
              ❯
            </button>
          </div>

          <div className="calendar-weekdays">
            <div>Dom</div>
            <div>Seg</div>
            <div>Ter</div>
            <div>Qua</div>
            <div>Qui</div>
            <div>Sex</div>
            <div>Sáb</div>
          </div>

          <div className="calendar-grid">{dias}</div>

          {selectedDate && (
            <div style={{ marginTop: '24px' }}>
              <div className="panel-card">
                <h3>{selectedDate.toLocaleDateString('pt-BR')}</h3>
                {feriadoSelecionado ? (
                  <>
                    <h4 style={{ color: '#a78bfa' }}>🎉 {feriadoSelecionado.name}</h4>
                    <p>Esta data é um feriado nacional.</p>
                  </>
                ) : (
                  <p>Nenhum feriado cadastrado para esta data.</p>
                )}
              </div>
            </div>
          )}
        </div>
      </section>
    </Layout>
  )
}

export default Calendario
