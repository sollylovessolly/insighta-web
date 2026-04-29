import { useState } from 'react'
import axios from 'axios'

const BASE_URL = 'https://intelligence-query-engine-assessment-production.up.railway.app'

function getHeaders() {
  return {
    Authorization: `Bearer ${localStorage.getItem('access_token')}`,
    'X-API-Version': '1'
  }
}

export default function Search() {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState([])
  const [total, setTotal] = useState(0)
  const [loading, setLoading] = useState(false)
  const [searched, setSearched] = useState(false)

  function handleSearch() {
    if (!query.trim()) return
    setLoading(true)
    setSearched(true)
    axios.get(`${BASE_URL}/api/profiles/search?q=${encodeURIComponent(query)}`, { headers: getHeaders() })
      .then(res => {
        setResults(res.data.data)
        setTotal(res.data.total)
      })
      .catch(console.error)
      .finally(() => setLoading(false))
  }

  return (
    <div>
      <h2>Natural Language Search</h2>
      <p style={{ color: '#666' }}>Try: "young males from nigeria" or "female adults from kenya"</p>

      <div style={styles.searchBar}>
        <input
          style={styles.input}
          value={query}
          onChange={e => setQuery(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && handleSearch()}
          placeholder='e.g. "young males from nigeria"'
        />
        <button style={styles.btn} onClick={handleSearch}>Search</button>
      </div>

      {loading && <p>Searching...</p>}

      {searched && !loading && (
        <div>
          <p style={{ color: '#666' }}>{total} result(s) found</p>
          <div style={styles.tableWrap}>
            <table style={styles.table}>
              <thead>
                <tr style={styles.thead}>
                  <th>Name</th><th>Gender</th><th>Age</th><th>Age Group</th><th>Country</th>
                </tr>
              </thead>
              <tbody>
                {results.map(p => (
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
        </div>
      )}
    </div>
  )
}

const styles = {
  searchBar: { display: 'flex', gap: '8px', marginBottom: '24px' },
  input: { flex: 1, padding: '10px 14px', borderRadius: '8px', border: '1px solid #ddd', fontSize: '15px' },
  btn: { background: '#4f46e5', color: 'white', border: 'none', borderRadius: '8px', padding: '10px 20px', cursor: 'pointer', fontSize: '15px' },
  tableWrap: { background: 'white', borderRadius: '10px', overflow: 'hidden', boxShadow: '0 2px 8px rgba(0,0,0,0.08)' },
  table: { width: '100%', borderCollapse: 'collapse' },
  thead: { background: '#4f46e5', color: 'white' },
  tr: { borderBottom: '1px solid #eee' },
  td: { padding: '12px 16px' }
}