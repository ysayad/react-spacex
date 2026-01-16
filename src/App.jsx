import { BrowserRouter, Routes, Route, NavLink } from 'react-router-dom'
import LaunchList from './components/LaunchList'
import LaunchDetail from './components/LaunchDetail'
import Dashboard from './components/Dashboard'
import './App.css'

function App() {
  return (
    <BrowserRouter>
      <div className="app">
        <header className="header">
          <h1>🚀 SpaceX Explorer</h1>
          <nav>
            <NavLink to="/" end>Lancements</NavLink>
            <NavLink to="/dashboard">Statistiques</NavLink>
          </nav>
        </header>
        
        <main className="main">
          <Routes>
            <Route path="/" element={<LaunchList />} />
            <Route path="/launch/:id" element={<LaunchDetail />} />
            <Route path="/dashboard" element={<Dashboard />} />
          </Routes>
        </main>
        
        <footer className="footer">
          <p>Données fournies par l'API SpaceX</p>
        </footer>
      </div>
    </BrowserRouter>
  )
}

export default App
