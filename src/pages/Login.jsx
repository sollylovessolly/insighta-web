const BASE_URL = 'https://intelligence-query-engine-assessment-production.up.railway.app'

export default function Login() {
  function handleLogin() {
    const redirect = encodeURIComponent(window.location.origin)
    window.location.href = `${BASE_URL}/auth/github?redirect=${redirect}`
  }

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1 style={styles.title}>⚡ Insighta Labs+</h1>
        <p style={styles.subtitle}>Profile Intelligence Platform</p>
        <button style={styles.btn} onClick={handleLogin}>
          🐙 Continue with GitHub
        </button>
      </div>
    </div>
  )
}

const styles = {
  container: { display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', background: '#f5f5f5' },
  card: { background: 'white', padding: '48px', borderRadius: '12px', boxShadow: '0 4px 20px rgba(0,0,0,0.1)', textAlign: 'center', minWidth: '320px' },
  title: { margin: '0 0 8px', fontSize: '28px' },
  subtitle: { color: '#666', marginBottom: '32px' },
  btn: { background: '#1a1a2e', color: 'white', border: 'none', borderRadius: '8px', padding: '12px 24px', fontSize: '16px', cursor: 'pointer', width: '100%' }
}