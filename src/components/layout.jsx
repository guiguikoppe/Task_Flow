import Navbar from './Navbar'
import Sidebar from './Sidebar'

function Layout({ children }) {
  return (
    <div
      style={{
        display: 'flex'
      }}
    >
      <Sidebar />

      <div
        style={{
          flex: 1
        }}
      >
        <Navbar />

        <main
          style={{
            padding: '30px'
          }}
        >
          {children}
        </main>
      </div>
    </div>
  )
}

export default Layout