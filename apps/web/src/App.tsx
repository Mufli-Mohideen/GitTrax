import { ApiStatus } from './components/ApiStatus'
import './App.css'

function App() {
  return (
    <main className="app">
      <header className="app__header">
        <h1>GitTrax</h1>
        <p className="app__tagline">Track your Git activity in one place.</p>
      </header>
      <ApiStatus />
    </main>
  )
}

export default App
