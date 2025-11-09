import { useState, useEffect } from 'react'
import Login from './components/Login'
import './App.css'

function App() {
  const [message, setMessage] = useState('')
  const [token, setToken] = useState('')

  useEffect(() => {
    fetch('/api/hello')
      .then(res => res.text())
      .then(setMessage)
  }, [])

  return (
    <div className="App">
      <h1>ERP Frontend</h1>
      <p>{message}</p>
      <Login onLogin={setToken} />
      {token && <p>Token: {token}</p>}
    </div>
  )
}

export default App
