import { useState } from 'react'
import { Route, Routes } from 'react-router-dom'
import ShadowHost from '../../components/admin/ShadowHost'
import { useAuth } from '../../context/AuthContext'
import adminCss from '../../styles/admin.css?inline'
import Dashboard from './Dashboard'
import Tournaments from './Tournaments'
import AdminGames from './Games'
import Users from './Users'
import History from './History'
import HomeSlides from './HomeSlides'

function AdminLogin() {
  const { adminLogin } = useAuth()
  const [u, setU] = useState('')
  const [p, setP] = useState('')
  const [m, setM] = useState('')
  const go = (e) => {
    e.preventDefault()
    if (!adminLogin(u, p)) setM('Wrong username or password.')
  }
  return (
    <section id="login" style={{ display: 'grid' }}>
      <form className="card glass" onSubmit={go}>
        <h2>Admin login</h2>
        <label htmlFor="au">Username</label>
        <input id="au" autoComplete="username" value={u} onChange={(e) => setU(e.target.value)} />
        <label htmlFor="ap">Password</label>
        <input id="ap" type="password" autoComplete="current-password" value={p} onChange={(e) => setP(e.target.value)} />
        <div className="msg" id="lm">{m}</div>
        <button className="btn pri" id="lg" type="submit" style={{ width: '100%', marginTop: 14 }}>Login</button>
      </form>
    </section>
  )
}

/** /admin/*: login gate, then the six admin pages. Navigation lives in the main navbar. */
export default function AdminLayout() {
  const { admin } = useAuth()
  return (
    <section className="view" id="v-admin" style={{ display: 'grid' }}>
      <ShadowHost css={adminCss}>
        <div id="aroot" className="emb">
          {!admin ? <AdminLogin /> : (
            <main id="app" style={{ display: 'block' }}>
              <Routes>
                <Route index element={<Dashboard />} />
                <Route path="tournaments" element={<Tournaments />} />
                <Route path="games" element={<AdminGames />} />
                <Route path="users" element={<Users />} />
                <Route path="history" element={<History />} />
                <Route path="home" element={<HomeSlides />} />
              </Routes>
            </main>
          )}
        </div>
      </ShadowHost>
    </section>
  )
}
