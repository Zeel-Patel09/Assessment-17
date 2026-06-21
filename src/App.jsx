import { useState, createContext, useContext } from 'react'
import { BrowserRouter, Routes, Route, Link, Navigate } from 'react-router-dom'
import './App.css'

const AuthContext = createContext()

const USERS = [
  { email: 'user@example.com', password: 'pass123', name: 'John User' },
  { email: 'admin@example.com', password: 'admin123', name: 'Admin User' },
]

function ProtectedRoute({ children }) {
  const { user } = useContext(AuthContext)
  return user ? children : <Navigate to="/login" replace />
}

function Login() {
  const { login } = useContext(AuthContext)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    const user = USERS.find((u) => u.email === email && u.password === password)
    if (user) login(user)
    else setError('Invalid credentials')
  }

  return (
    <div className="auth-page">
      <form onSubmit={handleSubmit} className="auth-form">
        <h1>🔒 Login</h1>
        <p className="hint">user@example.com / pass123</p>
        {error && <p className="error">{error}</p>}
        <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} required />
        <button type="submit">Sign In</button>
      </form>
    </div>
  )
}

function Home() {
  const { user, logout } = useContext(AuthContext)
  return (
    <div className="page">
      <nav>
        <Link to="/">Home</Link>
        <Link to="/dashboard">Dashboard</Link>
        <Link to="/profile">Profile</Link>
        <button onClick={logout}>Logout</button>
      </nav>
      <h1>Welcome, {user.name}!</h1>
      <p>This is a public page visible after login.</p>
    </div>
  )
}

function Dashboard() {
  return (
    <div className="page">
      <nav>
        <Link to="/">Home</Link>
        <Link to="/dashboard">Dashboard</Link>
        <Link to="/profile">Profile</Link>
      </nav>
      <h1>📊 Protected Dashboard</h1>
      <p>Only authenticated users can see this page.</p>
      <div className="cards">
        <div className="card">Analytics Data</div>
        <div className="card">Reports</div>
        <div className="card">Settings</div>
      </div>
    </div>
  )
}

function Profile() {
  const { user } = useContext(AuthContext)
  return (
    <div className="page">
      <nav>
        <Link to="/">Home</Link>
        <Link to="/dashboard">Dashboard</Link>
        <Link to="/profile">Profile</Link>
      </nav>
      <h1>👤 Profile</h1>
      <p>Name: {user.name}</p>
      <p>Email: {user.email}</p>
    </div>
  )
}

export default function App() {
  const [user, setUser] = useState(null)
  const login = (u) => setUser(u)
  const logout = () => setUser(null)

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={user ? <Navigate to="/" /> : <Login />} />
          <Route path="/" element={<ProtectedRoute><Home /></ProtectedRoute>} />
          <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
          <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </BrowserRouter>
    </AuthContext.Provider>
  )
}
