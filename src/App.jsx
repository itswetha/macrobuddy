import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import LandingPage from './pages/LandingPage'
import Dashboard from './pages/Dashboard'
import HealthBlueprint from './pages/HealthBlueprint'
import MessMenuMagic from './pages/MessMenuMagic'
import MealDiary from './pages/MealDiary'
import MacroDoctor from './pages/MacroDoctor'
import HealthStreaks from './pages/HealthStreaks'
import './App.css'
import { useAppState } from './state/AppState.jsx'

function App() {
  console.log('🚀 MacroBuddy App is rendering!')
  const { state } = useAppState()

  const RequireAuth = ({ children }) => {
    if (!state.auth.isAuthenticated) return <Navigate to="/" replace />
    return children
  }
  
  return (
    <Router>
      <div className="min-h-screen bg-gradient-to-br from-emerald-50 to-green-100">
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/dashboard" element={<RequireAuth><Dashboard /></RequireAuth>} />
          <Route path="/blueprint" element={<RequireAuth><HealthBlueprint /></RequireAuth>} />
          <Route path="/mess-menu" element={<RequireAuth><MessMenuMagic /></RequireAuth>} />
          <Route path="/meal-diary" element={<RequireAuth><MealDiary /></RequireAuth>} />
          <Route path="/macro-doctor" element={<RequireAuth><MacroDoctor /></RequireAuth>} />
          <Route path="/health-streaks" element={<RequireAuth><HealthStreaks /></RequireAuth>} />
        </Routes>
      </div>
    </Router>
  )
}

export default App
