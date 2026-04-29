import { useState, useEffect } from 'react'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import Profiles from './pages/Profiles'
import Search from './pages/Search'

const BASE_URL = 'https://intelligence-query-engine-assessment-production.up.railway.app'

export default function App() {
  const [user, setUser] = useState(null)
  const [page, setPage] = useState('dashboard')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Check for tokens in URL (after OAuth redirect)
    const params = new URLSearchParams(window.location.search)
    const access_token = params.get('access_token')
    const refresh_token = params.get('refresh_token')
    const username = params.get('username')
    const role = params.get('role')

    if (access_token) {
      localStorage.setItem('access_token', access_token)
      localStorage.setItem('refresh_token', refresh_token)
      localStorage.setItem('username', username)
      localStorage.setItem('role', role)
      window.history.replaceState({}, '', '/')
      setUser({ username, role })
      setLoading(false)
      return
    }

    const storedUser = localStorage.getItem('username')
    if (storedUser) {
      setUser({
        username: storedUser,
        role: localStorage.getItem('role')
      })
    }
    setLoading(false)
  }, [])

  function logout() {
    const refresh_token = localStorage.getItem('refresh_token')
    fetch(`${BASE_URL}/auth/logout`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ refresh_token })
    })
    localStorage.clear()
    setUser(null)
  }

  if (loading) return <div style={styles.center}>Loading...</div>
  if (!user) return <Login />

  return (
    <div style={styles.container}>
      <nav style={styles.nav}>
        <span style={styles.logo}>⚡ Insighta</span>
        <div style={styles.navLinks}>
          <button style={page === 'dashboard' ? styles.activeBtn : styles.navBtn} onClick={() => setPage('dashboard')}>Dashboard</button>
          <button style={page === 'profiles' ? styles.activeBtn : styles.navBtn} onClick={() => setPage('profiles')}>Profiles</button>
          <button style={page === 'search' ? styles.activeBtn : styles.navBtn} onClick={() => setPage('search')}>Search</button>
        </div>
        <div style={styles.userInfo}>
          <span style={styles.username}>@{user.username} ({user.role})</span>
          <button style={styles.logoutBtn} onClick={logout}>Logout</button>
        </div>
      </nav>

      <main style={styles.main}>
        {page === 'dashboard' && <Dashboard />}
        {page === 'profiles' && <Profiles />}
        {page === 'search' && <Search />}
      </main>
    </div>
  )
}

const styles = {
  container: { fontFamily: 'sans-serif', minHeight: '100vh', background: '#f5f5f5' },
  nav: { background: '#1a1a2e', color: 'white', padding: '12px 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' },
  logo: { fontSize: '20px', fontWeight: 'bold' },
  navLinks: { display: 'flex', gap: '8px' },
  navBtn: { background: 'transparent', color: 'white', border: '1px solid #444', borderRadius: '6px', padding: '6px 14px', cursor: 'pointer' },
  activeBtn: { background: '#4f46e5', color: 'white', border: 'none', borderRadius: '6px', padding: '6px 14px', cursor: 'pointer' },
  userInfo: { display: 'flex', alignItems: 'center', gap: '12px' },
  username: { fontSize: '14px', color: '#aaa' },
  logoutBtn: { background: '#dc2626', color: 'white', border: 'none', borderRadius: '6px', padding: '6px 14px', cursor: 'pointer' },
  main: { padding: '24px' },
  center: { display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }
}