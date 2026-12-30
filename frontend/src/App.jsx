import { useState, useEffect } from 'react'
import './App.css'
import Login from './components/Login'
import ProblemForm from './components/ProblemForm'
import ProblemList from './components/ProblemList'

function App() {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [problems, setProblems] = useState([])
  const [title, setTitle] = useState("")
  const [difficulty, setDifficulty] = useState("")
  const [loggedIn, setLoggedIn] = useState(!!localStorage.getItem("token"))

  const fetchProblems = async () => {
    const token = localStorage.getItem("token")
    const res = await fetch("http://localhost:3000/api/problems", {
      headers: { Authorization: `Bearer ${token}` },
    })
    const data = await res.json()
    if (Array.isArray(data)) setProblems(data)
  }

  useEffect(() => {
    fetchProblems()
  }, [])

  const handleLogin = async () => {
    const res = await fetch("http://localhost:3000/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    })
    const data = await res.json()
    if (data.token) {
      localStorage.setItem("token", data.token)
      setLoggedIn(true)
      fetchProblems()
    }
  }

  const handleRegister = async () => {
    await fetch("http://localhost:3000/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, password }),
    })
    handleLogin()
  }

  const handleLogout = () => {
    localStorage.removeItem("token")
    setLoggedIn(false)
    setProblems([])
  }

  const handleAdd = async () => {
    const token = localStorage.getItem("token")
    await fetch("http://localhost:3000/api/problems", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ title, difficulty }),
    })
    setTitle("")
    setDifficulty("")
    fetchProblems()
  }

  const handleDelete = async (id) => {
    const token = localStorage.getItem("token")
    await fetch(`http://localhost:3000/api/problems/${id}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` },
    })
    fetchProblems()
  }

  const handleSolved = async (id, solved) => {
    const token = localStorage.getItem("token")
    await fetch(`http://localhost:3000/api/problems/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ solved: !solved }),
    })
    fetchProblems()
  }

  return (
    <div className="app">
      {!loggedIn ? (
        <Login
          name={name} setName={setName}
          email={email} setEmail={setEmail}
          password={password} setPassword={setPassword}
          handleLogin={handleLogin}
          handleRegister={handleRegister}
        />
      ) : (
        <div className="container">
          <div className="topbar">
            <h1 className="brand">DSA Tracker</h1>
            <button className="btn btn-outline" onClick={handleLogout}>Logout</button>
          </div>

          <ProblemForm
            title={title} setTitle={setTitle}
            difficulty={difficulty} setDifficulty={setDifficulty}
            handleAdd={handleAdd}
          />

          <ProblemList
            problems={problems}
            handleSolved={handleSolved}
            handleDelete={handleDelete}
          />
        </div>
      )}
    </div>
  )
}

export default App