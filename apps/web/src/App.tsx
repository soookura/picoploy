import { useEffect, useState } from 'react'
import { api } from './api'

function App() {
  const [status, setStatus] = useState('checking...')

  useEffect(() => {
    api.health
      .$get()
      .then((res) => res.json())
      .then((data) => setStatus(data.status))
      .catch(() => setStatus('unreachable'))
  }, [])

  return (
    <main>
      <h1>picoploy</h1>
      <p>API: {status}</p>
    </main>
  )
}

export default App
