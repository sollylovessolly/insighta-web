import { useState, useEffect } from 'react'
import axios from 'axios'

const BASE_URL = 'https://intelligence-query-engine-assessment-production.up.railway.app'

function getHeaders() {
  return {
    Authorization: `Bearer ${localStorage.getItem('access_token')}`,
    'X-API-Version': '1'
  }
}

export default function Profiles() {
  const [profiles, setProfiles] = useState([])
  const [page, setPage] = useState(1)
  const [total, setTotal] = useState(0)
  const [totalPages, setTotalPages] = useState(1)
  const [gender, setGender] = useState('')
  const [loading, setLoading] = useState(false)

  function fetch(p = 1) {
    setLoading(true)
    const params = new URLSearchParams({ page: p, limit: 10 })
    if (gender) params.set('gender', gender)

    axios.get(`${BASE_URL}/api/profiles?${params}`, { headers: getHeaders() })
      .then(res => {
        setProfiles(res.data.data)
        setTotal(res.data.total)
        setTotalPages(res.data.total_pages)
        setPage(p)
      })
      .catch(console.error)
      .finally(() => setLoading(false))
  }

  useEffect(() => { fetch(1) }, [gender])

  return (
    <div>
      <div style={styles.header}>
        <h2>Profiles ({total} total)</h2>
        <select style={styles.select} value={gender} onChange={e => setGender(e.target.value)}>
          <option value="">All genders</option>
          <option value="male">Male</option>
          <option value="female">Female</option>
        </select>
      </div>

      {loading ? <p>Loading...</p> : (
        <div style={styles.tableWrap}>
          <table style={styles.table}>
            <thead>
              <tr style={styles.thead}>
                <th>Name</th><th>Gender</th><th>Age</th><th>Age Group</th><th>Country</th>
              </tr>
            </thead>
            <tbody>
              {profiles.map(p => (
                <tr key={p.id} style={styles.tr}>
                  <td style={styles.td}>{p.name}</td>
                  <td style={styles.td}>{p.gender}</td>
                  <td style={styles.td}>{p.age}</td>
                  <td style={styles.td}>{p.age_group}</td>
                  <td style={styles.td}>{p.country_name}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <div style={styles.pagination}>
        <button style={styles.pageBtn} disabled={page <= 1} onClick={() => fetch(page - 1)}>← Prev</button>
        <span style={styles.pageInfo}>Page {page} of {totalPages}</span>
        <button style={styles.pageBtn} disabled={page >= totalPages} onClick={() => fetch(page + 1)}>Next →</button>
      </div>
    </div>
  )
}

const styles = {
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' },
  select: { padding: '8px 12px', borderRadius: '6px', border: '1px solid #ddd' },
  tableWrap: { background: 'white', borderRadius: '10px', overflow: 'hidden', boxShadow: '0 2px 8px rgba(0,0,0,0.08)' },
  table: { width: '100%', borderCollapse: 'collapse' },
  thead: { background: '#4f46e5', color: 'white' },
  tr: { borderBottom: '1px solid #eee' },
  td: { padding: '12px 16px' },
  pagination: { display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '16px', marginTop: '16px' },
  pageBtn: { background: '#4f46e5', color: 'white', border: 'none', borderRadius: '6px', padding: '8px 16px', cursor: 'pointer' },
  pageInfo: { color: '#666' }
}