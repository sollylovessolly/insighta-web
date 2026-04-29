import { useState, useEffect } from 'react'
import axios from 'axios'

const BASE_URL = 'https://intelligence-query-engine-assessment-production.up.railway.app'

function getHeaders() {
  return {
    Authorization: `Bearer ${localStorage.getItem('access_token')}`,
    'X-API-Version': '1'
  }
}

export default function Dashboard() {
  const [stats, setStats] = useState(null)

  useEffect(() => {
    axios.get(`${BASE_URL}/api/profiles`, { headers: getHeaders() })
      .then(res => setStats(res.data))
      .catch(console.error)
  }, [])

  return (
    <div>
      <h2>Dashboard</h2>
      {stats ? (
        <div style={styles.grid}>
          <div style={styles.card}>
            <div style={styles.num}>{stats.total}</div>
            <div style={styles.label}>Total Profiles</div>
          </div>
          <div style={styles.card}>
            <div style={styles.num}>{stats.total_pages}</div>
            <div style={styles.label}>Total Pages</div>
          </div>
          <div style={styles.card}>
            <div style={styles.num}>{localStorage.getItem('role')}</div>
            <div style={styles.label}>Your Role</div>
          </div>
          <div style={styles.card}>
            <div style={styles.num}>@{localStorage.getItem('username')}</div>
            <div style={styles.label}>Logged in as</div>
          </div>
        </div>
      ) : (
        <p>Loading stats...</p>
      )}
    </div>
  )
}

const styles = {
  grid: { display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px', marginTop: '16px' },
  card: { background: 'white', borderRadius: '10px', padding: '24px', textAlign: 'center', boxShadow: '0 2px 8px rgba(0,0,0,0.08)' },
  num: { fontSize: '28px', fontWeight: 'bold', color: '#4f46e5' },
  label: { color: '#666', marginTop: '8px' }
}