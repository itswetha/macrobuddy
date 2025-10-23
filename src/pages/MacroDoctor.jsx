import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowLeft, AlertTriangle, Plus, Star, TrendingUp, Target, Zap } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { useAppState } from '../state/AppState.jsx'

const MacroDoctor = () => {
  const navigate = useNavigate()
  const [selectedSuggestion, setSelectedSuggestion] = useState(null)
  const { addMeal, addFoodToMeal, computeTotalsForDate, state } = useAppState()

  // Sample current nutrition status
  const totals = computeTotalsForDate()
  const currentMacros = totals

  const dailyTargets = state.targets.calories ? state.targets : {
    calories: 2200,
    protein: 120,
    carbs: 220,
    fats: 80
  }

  // Sample alerts and suggestions
  const alerts = [
    {
      id: 1,
      type: 'warning',
      message: 'You\'re low on protein today',
      icon: AlertTriangle,
      color: 'amber',
      priority: 'high'
    },
    {
      id: 2,
      type: 'info',
      message: 'Consider adding more healthy fats',
      icon: Target,
      color: 'blue',
      priority: 'medium'
    }
  ]

  const suggestions = [
    {
      id: 1,
      name: 'Grilled Chicken Breast',
      image: '🍗',
      calories: 165,
      protein: 31,
      carbs: 0,
      fats: 3.6,
      nutrientScore: 95,
      reason: 'High protein, low fat - perfect for your goals',
      category: 'protein'
    },
    {
      id: 2,
      name: 'Greek Yogurt',
      image: '🥛',
      calories: 59,
      protein: 10,
      carbs: 3.6,
      fats: 0.4,
      nutrientScore: 88,
      reason: 'Excellent protein source with probiotics',
      category: 'protein'
    },
    {
      id: 3,
      name: 'Avocado',
      image: '🥑',
      calories: 160,
      protein: 2,
      carbs: 9,
      fats: 15,
      nutrientScore: 92,
      reason: 'Healthy monounsaturated fats and fiber',
      category: 'fats'
    },
    {
      id: 4,
      name: 'Quinoa',
      image: '🌾',
      calories: 120,
      protein: 4.4,
      carbs: 22,
      fats: 1.9,
      nutrientScore: 85,
      reason: 'Complete protein with complex carbs',
      category: 'carbs'
    },
    {
      id: 5,
      name: 'Salmon',
      image: '🐟',
      calories: 208,
      protein: 25,
      carbs: 0,
      fats: 12,
      nutrientScore: 98,
      reason: 'Omega-3 fatty acids and high-quality protein',
      category: 'protein'
    },
    {
      id: 6,
      name: 'Sweet Potato',
      image: '🍠',
      calories: 86,
      protein: 1.6,
      carbs: 20,
      fats: 0.1,
      nutrientScore: 82,
      reason: 'Complex carbs with beta-carotene',
      category: 'carbs'
    }
  ]

  const getProgressPercentage = (current, target) => {
    return Math.min((current / target) * 100, 100)
  }

  const getProgressColor = (current, target) => {
    const percentage = (current / target) * 100
    if (percentage >= 90) return 'bg-green-500'
    if (percentage >= 70) return 'bg-yellow-500'
    return 'bg-red-500'
  }

  const getCategoryColor = (category) => {
    const colors = {
      protein: 'from-blue-400 to-blue-600',
      carbs: 'from-amber-400 to-amber-600',
      fats: 'from-rose-400 to-rose-600'
    }
    return colors[category] || 'from-gray-400 to-gray-600'
  }

  const getAlertColor = (color) => {
    const colors = {
      amber: 'from-amber-400 to-orange-500',
      blue: 'from-blue-400 to-blue-600',
      red: 'from-red-400 to-red-600'
    }
    return colors[color] || colors.blue
  }

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Background with healthy ingredients */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-5"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1498837167922-ddd27525d352?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80')`
        }}
      />
      
      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-emerald-50/80 to-green-100/80" />
      
      <div className="relative z-10 min-h-screen p-6">
        {/* Header */}
        <motion.div
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="flex items-center mb-8"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate('/dashboard')}
            className="mr-4 p-2 bg-emerald-600 text-white rounded-xl hover:bg-emerald-700 transition-colors"
          >
            <ArrowLeft className="w-6 h-6" />
          </motion.button>
          <div>
            <h1 className="text-4xl font-bold text-emerald-800">
              🚀 Macro Doctor
            </h1>
            <p className="text-lg text-emerald-600">
              Your Smart Nutrition Assistant
            </p>
          </div>
        </motion.div>

        <div className="max-w-6xl mx-auto">
          {/* Alert Banner */}
          {alerts.length > 0 && (
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="mb-8"
            >
              {alerts.map((alert, index) => (
                <motion.div
                  key={alert.id}
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.4 + index * 0.1, duration: 0.6 }}
                  className={`bg-gradient-to-r ${getAlertColor(alert.color)} rounded-2xl p-6 mb-4 text-white shadow-xl`}
                >
                  <div className="flex items-center space-x-4">
                    <alert.icon className="w-8 h-8" />
                    <div>
                      <h3 className="text-lg font-bold">
                        {alert.type === 'warning' ? '⚠️' : 'ℹ️'} {alert.message}
                      </h3>
                      <p className="text-sm opacity-90">
                        Priority: {alert.priority} • Action recommended
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          )}

          {/* Current Status */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 mb-8 border border-emerald-200 shadow-xl"
          >
            <h2 className="text-2xl font-bold text-emerald-800 mb-6 flex items-center">
              <TrendingUp className="w-6 h-6 mr-2" />
              Current Nutrition Status
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {[
                { name: 'Calories', current: currentMacros.calories, target: dailyTargets.calories, color: 'emerald', icon: '🔥' },
                { name: 'Protein', current: currentMacros.protein, target: dailyTargets.protein, color: 'blue', icon: '🥩' },
                { name: 'Carbs', current: currentMacros.carbs, target: dailyTargets.carbs, color: 'amber', icon: '🍞' },
                { name: 'Fats', current: currentMacros.fats, target: dailyTargets.fats, color: 'rose', icon: '🥑' }
              ].map((macro, index) => (
                <div key={macro.name} className="text-center">
                  <div className="text-3xl mb-2">{macro.icon}</div>
                  <div className="text-2xl font-bold text-gray-800 mb-1">
                    {macro.current}/{macro.target}
                  </div>
                  <div className="text-sm text-gray-600 mb-2">{macro.name}</div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${getProgressPercentage(macro.current, macro.target)}%` }}
                      transition={{ duration: 1, delay: 0.6 + index * 0.1 }}
                      className={`h-2 rounded-full ${getProgressColor(macro.current, macro.target)}`}
                    />
                  </div>
                  <div className="text-xs text-gray-500 mt-1">
                    {Math.round(getProgressPercentage(macro.current, macro.target))}%
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Smart Suggestions */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.6 }}
          >
            <h2 className="text-2xl font-bold text-emerald-800 mb-6 flex items-center">
              <Zap className="w-6 h-6 mr-2" />
              Smart Food Suggestions
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {suggestions.map((suggestion, index) => (
                <motion.div
                  key={suggestion.id}
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.8 + index * 0.1, duration: 0.6 }}
                  whileHover={{ scale: 1.02, y: -5 }}
                  className={`bg-gradient-to-br ${getCategoryColor(suggestion.category)} rounded-2xl p-6 text-white shadow-xl hover:shadow-2xl transition-all duration-300 cursor-pointer`}
                  onClick={() => setSelectedSuggestion(suggestion)}
                >
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-4xl">{suggestion.image}</span>
                    <div className="flex items-center space-x-1">
                      <Star className="w-4 h-4 fill-current" />
                      <span className="text-sm font-bold">{suggestion.nutrientScore}</span>
                    </div>
                  </div>
                  
                  <h3 className="text-lg font-bold mb-2">{suggestion.name}</h3>
                  <p className="text-sm opacity-90 mb-4">{suggestion.reason}</p>
                  
                  <div className="grid grid-cols-2 gap-2 text-xs mb-4">
                    <div className="bg-white/20 rounded-lg p-2 text-center">
                      <div className="font-bold">{suggestion.calories}</div>
                      <div className="opacity-80">cal</div>
                    </div>
                    <div className="bg-white/20 rounded-lg p-2 text-center">
                      <div className="font-bold">{suggestion.protein}g</div>
                      <div className="opacity-80">protein</div>
                    </div>
                    <div className="bg-white/20 rounded-lg p-2 text-center">
                      <div className="font-bold">{suggestion.carbs}g</div>
                      <div className="opacity-80">carbs</div>
                    </div>
                    <div className="bg-white/20 rounded-lg p-2 text-center">
                      <div className="font-bold">{suggestion.fats}g</div>
                      <div className="opacity-80">fats</div>
                    </div>
                  </div>
                  
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={(e) => {
                      e.stopPropagation()
                      // Add as a new meal (quick add)
                      addMeal(new Date().toISOString().split('T')[0], {
                        time: 'now',
                        type: 'snack',
                        foods: [{
                          name: suggestion.name,
                          calories: suggestion.calories,
                          protein: suggestion.protein,
                          carbs: suggestion.carbs,
                          fats: suggestion.fats,
                        }]
                      })
                    }}
                    className="w-full py-2 bg-white/20 hover:bg-white/30 rounded-xl font-semibold transition-colors flex items-center justify-center space-x-2"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Add to Diary</span>
                  </motion.button>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* AI Insights */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 1.2, duration: 0.6 }}
            className="mt-12"
          >
            <div className="bg-gradient-to-br from-emerald-50 to-green-100 rounded-2xl p-8 border border-emerald-200 shadow-xl">
              <h2 className="text-2xl font-bold text-emerald-800 mb-6 text-center">
                🤖 AI Nutrition Insights
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white/80 rounded-xl p-6">
                  <h3 className="text-lg font-semibold text-emerald-700 mb-3">
                    📊 Today's Analysis
                  </h3>
                  <ul className="space-y-2 text-sm text-gray-700">
                    <li>• You're 79% towards your protein goal</li>
                    <li>• Consider adding lean protein sources</li>
                    <li>• Your carb intake is well-balanced</li>
                    <li>• Healthy fats could be increased</li>
                  </ul>
                </div>
                <div className="bg-white/80 rounded-xl p-6">
                  <h3 className="text-lg font-semibold text-emerald-700 mb-3">
                    🎯 Recommendations
                  </h3>
                  <ul className="space-y-2 text-sm text-gray-700">
                    <li>• Add 25g more protein today</li>
                    <li>• Include omega-3 rich foods</li>
                    <li>• Maintain current carb levels</li>
                    <li>• Stay hydrated throughout the day</li>
                  </ul>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}

export default MacroDoctor
