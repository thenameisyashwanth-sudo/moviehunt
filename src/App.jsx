import './App.css'
import { AllRoutes } from './Components/AllRoutes'
import { Header } from './Components/Header'
import { Footer } from './Components/Footer'

function App() {
  return (
    <div className="app-shell">
      <Header />
      <main className="app-main">
        <AllRoutes />
      </main>
      <Footer />
    </div>
  )
}

export default App
