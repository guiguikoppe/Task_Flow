function Navbar() {
  return (
    <header
      style={{
        height: '70px',
        background: '#111827',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 30px',
        borderBottom: '1px solid #1f2937'
      }}
    >
      <h2>TaskFlow</h2>

      <div>
        <span>👤 Usuário</span>
      </div>
    </header>
  )
}

export default Navbar