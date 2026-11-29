import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import GoldenA from '../components/GoldenA'
import View from '../components/View'

export default function Login() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const [u, setU] = useState('')
  const [p, setP] = useState('')
  const [err, setErr] = useState('')

  const submit = (e) => {
    e.preventDefault()
    if (!u.trim() || !p) { setErr('Enter username and password.'); return }
    login(u.trim())
    navigate('/')
  }

  return (
    <View id="v-login">
      <form className="card" onSubmit={submit}>
        <div style={{ textAlign: 'center', marginBottom: 6 }}><GoldenA className="m" /></div>
        <h2 style={{ fontSize: 26, margin: '0 0 10px', textAlign: 'center' }}>Login to Arena</h2>
        <label htmlFor="u">Username</label>
        <input id="u" autoComplete="username" value={u} onChange={(e) => setU(e.target.value)} />
        <label htmlFor="p">Password</label>
        <input id="p" type="password" autoComplete="current-password" value={p} onChange={(e) => setP(e.target.value)} />
        <div className="err" id="err">{err}</div>
        <button className="btn" id="go" type="submit">Login</button>
      </form>
    </View>
  )
}
