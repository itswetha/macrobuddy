import { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import { ArrowLeft, Plus, Edit3, Trash2, Clock, TrendingUp, X, Search } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { useAppState } from '../state/AppState.jsx'

const MealDiary = () => {
  const navigate = useNavigate()
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0])
  const { state, addMeal, removeMeal, addFoodToMeal, computeTotalsForDate } = useAppState()

  // Add Meal modal state
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [newMealType, setNewMealType] = useState('breakfast')
  const [foodSearch, setFoodSearch] = useState('')
  const [selectedItems, setSelectedItems] = useState([]) // {id,name,calories,protein,carbs,fats,grams}

  // Food database (per 100g)
  const foodDatabase = [
    { id: 1, name: 'Chicken Breast', calories: 165, protein: 31, carbs: 0, fats: 3.6, emoji: '🍗' },
    { id: 2, name: 'Brown Rice', calories: 111, protein: 2.6, carbs: 23, fats: 0.9, emoji: '🍚' },
    { id: 3, name: 'Broccoli', calories: 34, protein: 2.8, carbs: 7, fats: 0.4, emoji: '🥦' },
    { id: 4, name: 'Salmon', calories: 208, protein: 25, carbs: 0, fats: 12, emoji: '🐟' },
    { id: 5, name: 'Sweet Potato', calories: 86, protein: 1.6, carbs: 20, fats: 0.1, emoji: '🍠' },
    { id: 6, name: 'Avocado', calories: 160, protein: 2, carbs: 9, fats: 15, emoji: '🥑' },
    { id: 7, name: 'Eggs', calories: 155, protein: 13, carbs: 1.1, fats: 11, emoji: '🥚' },
    { id: 8, name: 'Quinoa', calories: 120, protein: 4.4, carbs: 22, fats: 1.9, emoji: '🌾' },
    { id: 9, name: 'Greek Yogurt', calories: 59, protein: 10, carbs: 3.6, fats: 0.4, emoji: '🥛' },
    { id: 10, name: 'Almonds', calories: 579, protein: 21, carbs: 22, fats: 50, emoji: '🥜' },
    { id: 11, name: 'Banana', calories: 89, protein: 1.1, carbs: 23, fats: 0.3, emoji: '🍌' },
    { id: 12, name: 'Spinach', calories: 23, protein: 2.9, carbs: 3.6, fats: 0.4, emoji: '🥬' },
    // South Indian foods (per 100g, approximate)
    { id: 101, name: 'Idli', calories: 128, protein: 4.0, carbs: 27.0, fats: 0.4, emoji: '🫓' },
    { id: 102, name: 'Plain Dosa', calories: 168, protein: 3.9, carbs: 30.0, fats: 3.7, emoji: '🥞' },
    { id: 103, name: 'Masala Dosa (filling only)', calories: 185, protein: 4.0, carbs: 24.0, fats: 7.0, emoji: '🥔' },
    { id: 104, name: 'Sambar', calories: 65, protein: 3.0, carbs: 10.0, fats: 1.2, emoji: '🍲' },
    { id: 105, name: 'Coconut Chutney', calories: 180, protein: 2.0, carbs: 6.0, fats: 16.0, emoji: '🥥' },
    { id: 106, name: 'Upma', calories: 155, protein: 4.0, carbs: 28.0, fats: 3.0, emoji: '🍚' },
    { id: 107, name: 'Ven Pongal', calories: 155, protein: 3.8, carbs: 22.0, fats: 5.0, emoji: '🍚' },
    { id: 108, name: 'Lemon Rice', calories: 190, protein: 3.5, carbs: 33.0, fats: 4.5, emoji: '🍋' },
    { id: 109, name: 'Curd Rice', calories: 154, protein: 3.6, carbs: 25.0, fats: 3.5, emoji: '🍚' },
    { id: 110, name: 'Rasam', calories: 30, protein: 1.5, carbs: 5.0, fats: 0.5, emoji: '🥣' },
    { id: 111, name: 'Medu Vada', calories: 262, protein: 6.0, carbs: 28.0, fats: 14.0, emoji: '🍩' },
    { id: 112, name: 'Uttapam (plain)', calories: 160, protein: 4.0, carbs: 30.0, fats: 3.0, emoji: '🥞' },
    { id: 113, name: 'Pesarattu', calories: 140, protein: 7.0, carbs: 24.0, fats: 1.5, emoji: '🌿' },
    { id: 114, name: 'Ragi Dosa', calories: 150, protein: 5.0, carbs: 28.0, fats: 2.0, emoji: '🌾' },
    { id: 115, name: 'Appam', calories: 152, protein: 2.5, carbs: 32.0, fats: 1.5, emoji: '🥞' },
    { id: 116, name: 'Puttu', calories: 180, protein: 4.0, carbs: 38.0, fats: 0.8, emoji: '🍚' },
    { id: 117, name: 'Avial', calories: 85, protein: 2.0, carbs: 7.0, fats: 5.0, emoji: '🥗' },
    { id: 118, name: 'Cabbage Poriyal', calories: 90, protein: 2.0, carbs: 8.0, fats: 5.0, emoji: '🥬' },
    { id: 119, name: 'Fish Curry', calories: 120, protein: 14.0, carbs: 3.0, fats: 5.0, emoji: '🐟' },
    { id: 120, name: 'Chicken Chettinad', calories: 165, protein: 18.0, carbs: 5.0, fats: 7.0, emoji: '🍛' },
    { id: 121, name: 'Parotta', calories: 320, protein: 6.0, carbs: 48.0, fats: 10.0, emoji: '🥐' }
  ]

  const filteredFoods = useMemo(() => {
    const term = foodSearch.trim().toLowerCase()
    if (!term) return foodDatabase
    return foodDatabase.filter(f => f.name.toLowerCase().includes(term))
  }, [foodSearch])

  const addItemToSelection = (food) => {
    setSelectedItems(prev => {
      const exists = prev.find(it => it.id === food.id)
      if (exists) return prev
      return [...prev, { ...food, grams: 100 }]
    })
  }

  const updateItemGrams = (id, grams) => {
    const g = Math.max(0, Number(grams) || 0)
    setSelectedItems(prev => prev.map(it => it.id === id ? { ...it, grams: g } : it))
  }

  const removeItem = (id) => {
    setSelectedItems(prev => prev.filter(it => it.id !== id))
  }

  const scaleMacros = (food, grams) => {
    const m = grams / 100
    return {
      calories: Math.round(food.calories * m),
      protein: Math.round(food.protein * m * 10) / 10,
      carbs: Math.round(food.carbs * m * 10) / 10,
      fats: Math.round(food.fats * m * 10) / 10,
    }
  }

  const saveMealFromSelection = () => {
    if (!selectedItems.length) return
    const now = new Date()
    const time = `${String(now.getHours()).padStart(2,'0')}:${String(now.getMinutes()).padStart(2,'0')}`
    const foods = selectedItems.map(it => ({
      name: it.name,
      ...scaleMacros(it, it.grams),
    }))
    addMeal(selectedDate, { time, type: newMealType, foods })
    setIsModalOpen(false)
    setSelectedItems([])
    setFoodSearch('')
  }

  const meals = (state.diaryByDate[selectedDate]?.meals) || []

  const getMealTypeIcon = (type) => {
    const icons = {
      breakfast: '🌅',
      lunch: '☀️',
      dinner: '🌙',
      snack: '🍎'
    }
    return icons[type] || '🍽️'
  }

  const getMealTypeColor = (type) => {
    const colors = {
      breakfast: 'from-orange-400 to-yellow-500',
      lunch: 'from-yellow-400 to-orange-500',
      dinner: 'from-purple-400 to-indigo-500',
      snack: 'from-green-400 to-emerald-500'
    }
    return colors[type] || 'from-gray-400 to-gray-500'
  }

  const totalMacros = useMemo(() => computeTotalsForDate(selectedDate), [state, selectedDate])
  const dailyTargets = state.targets.calories ? state.targets : { calories: 2200, protein: 120, carbs: 220, fats: 80 }

  const getProgressPercentage = (current, target) => {
    return Math.min((current / target) * 100, 100)
  }

  const getProgressColor = (current, target) => {
    const percentage = (current / target) * 100
    if (percentage >= 90) return 'bg-green-500'
    if (percentage >= 70) return 'bg-yellow-500'
    return 'bg-red-500'
  }

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Background with meal prep imagery */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-5"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80')`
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
          className="flex items-center justify-between mb-8"
        >
          <div className="flex items-center">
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
                📖 Meal Diary
              </h1>
              <p className="text-lg text-emerald-600">
                Your Daily Food Timeline
              </p>
            </div>
          </div>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsModalOpen(true)}
            className="flex items-center space-x-2 px-4 py-2 bg-emerald-600 text-white rounded-xl hover:bg-emerald-700 transition-colors"
          >
            <Plus className="w-5 h-5" />
            <span>Add Meal</span>
          </motion.button>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          {/* Date Selector */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="mb-8"
          >
            <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-4 border border-emerald-200 shadow-lg">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <Clock className="w-6 h-6 text-emerald-600" />
                  <input
                    type="date"
                    value={selectedDate}
                    onChange={(e) => setSelectedDate(e.target.value)}
                    className="text-lg font-semibold text-emerald-800 bg-transparent border-none focus:outline-none"
                  />
                </div>
                <div className="text-sm text-gray-600">
                  {new Date(selectedDate).toLocaleDateString('en-US', { 
                    weekday: 'long', 
                    year: 'numeric', 
                    month: 'long', 
                    day: 'numeric' 
                  })}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Summary Bar */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="sticky top-4 z-20 mb-8"
          >
            <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-6 border border-emerald-200 shadow-xl">
              <h2 className="text-xl font-bold text-emerald-800 mb-4 flex items-center">
                <TrendingUp className="w-6 h-6 mr-2" />
                Daily Progress
              </h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-emerald-600">
                    {totalMacros.calories}/{dailyTargets.calories}
                  </div>
                  <div className="text-sm text-gray-600 mb-2">Calories</div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${getProgressPercentage(totalMacros.calories, dailyTargets.calories)}%` }}
                      transition={{ duration: 1 }}
                      className={`h-2 rounded-full ${getProgressColor(totalMacros.calories, dailyTargets.calories)}`}
                    />
                  </div>
                </div>
                <div className="text-center">
                  <div className="text-xl font-bold text-blue-600">
                    {totalMacros.protein.toFixed(1)}/{dailyTargets.protein}g
                  </div>
                  <div className="text-sm text-gray-600 mb-2">Protein</div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${getProgressPercentage(totalMacros.protein, dailyTargets.protein)}%` }}
                      transition={{ duration: 1, delay: 0.2 }}
                      className={`h-2 rounded-full ${getProgressColor(totalMacros.protein, dailyTargets.protein)}`}
                    />
                  </div>
                </div>
                <div className="text-center">
                  <div className="text-xl font-bold text-amber-600">
                    {totalMacros.carbs.toFixed(1)}/{dailyTargets.carbs}g
                  </div>
                  <div className="text-sm text-gray-600 mb-2">Carbs</div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${getProgressPercentage(totalMacros.carbs, dailyTargets.carbs)}%` }}
                      transition={{ duration: 1, delay: 0.4 }}
                      className={`h-2 rounded-full ${getProgressColor(totalMacros.carbs, dailyTargets.carbs)}`}
                    />
                  </div>
                </div>
                <div className="text-center">
                  <div className="text-xl font-bold text-rose-600">
                    {totalMacros.fats.toFixed(1)}/{dailyTargets.fats}g
                  </div>
                  <div className="text-sm text-gray-600 mb-2">Fats</div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${getProgressPercentage(totalMacros.fats, dailyTargets.fats)}%` }}
                      transition={{ duration: 1, delay: 0.6 }}
                      className={`h-2 rounded-full ${getProgressColor(totalMacros.fats, dailyTargets.fats)}`}
                    />
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Meal Timeline */}
          <div className="space-y-6">
            {meals.map((meal, index) => (
              <motion.div
                key={meal.id}
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.6 + index * 0.1, duration: 0.6 }}
                className="relative"
              >
                {/* Timeline line */}
                {index < meals.length - 1 && (
                  <div className="absolute left-8 top-16 w-0.5 h-full bg-emerald-200" />
                )}
                
                <div className="flex items-start space-x-4">
                  {/* Time badge */}
                  <div className={`flex-shrink-0 w-16 h-16 bg-gradient-to-br ${getMealTypeColor(meal.type)} rounded-full flex items-center justify-center text-white font-bold shadow-lg`}>
                    <span className="text-2xl">{getMealTypeIcon(meal.type)}</span>
                  </div>
                  
                  {/* Meal card */}
                  <div className="flex-1 bg-white/90 backdrop-blur-sm rounded-2xl p-6 border border-emerald-200 shadow-lg hover:shadow-xl transition-all duration-300">
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <h3 className="text-xl font-bold text-emerald-800 capitalize">
                          {meal.type} - {meal.time}
                        </h3>
                        <p className="text-sm text-gray-600">
                          {meal.foods.length} food items
                        </p>
                      </div>
                      <div className="flex space-x-2">
                        <motion.button
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                          className="p-2 text-emerald-600 hover:text-emerald-800 transition-colors"
                        >
                          <Edit3 className="w-5 h-5" />
                        </motion.button>
                        <motion.button
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                          onClick={() => removeMeal(selectedDate, meal.id)}
                          className="p-2 text-red-500 hover:text-red-700 transition-colors"
                        >
                          <Trash2 className="w-5 h-5" />
                        </motion.button>
                      </div>
                    </div>
                    
                    {/* Food items */}
                    <div className="space-y-3 mb-4">
                      {(meal.foods || []).map((food, foodIndex) => (
                        <div key={foodIndex} className="flex items-center justify-between py-2 px-3 bg-emerald-50 rounded-lg">
                          <span className="font-medium text-emerald-800">{food.name}</span>
                          <span className="text-sm text-gray-600">
                            {food.calories} cal • {food.protein}g protein • {food.carbs}g carbs • {food.fats}g fats
                          </span>
                        </div>
                      ))}
                    </div>
                    
                    {/* Meal totals */}
                    <div className="border-t border-emerald-200 pt-4">
                      <div className="flex items-center justify-between">
                        <span className="font-semibold text-emerald-800">Meal Total:</span>
                        <div className="flex space-x-4 text-sm">
                          {(() => {
                            const totals = (meal.foods || []).reduce((t, f) => ({
                              calories: t.calories + Number(f.calories||0),
                              protein: t.protein + Number(f.protein||0),
                              carbs: t.carbs + Number(f.carbs||0),
                              fats: t.fats + Number(f.fats||0),
                            }), { calories:0, protein:0, carbs:0, fats:0 })
                            return (
                              <>
                                <span className="text-emerald-600 font-medium">{totals.calories} cal</span>
                                <span className="text-blue-600">{totals.protein.toFixed(1)}g protein</span>
                                <span className="text-amber-600">{totals.carbs.toFixed(1)}g carbs</span>
                                <span className="text-rose-600">{totals.fats.toFixed(1)}g fats</span>
                              </>
                            )
                          })()}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* End of Day Report */}
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 1.2, duration: 0.6 }}
            className="mt-12"
          >
            <div className="bg-gradient-to-br from-emerald-50 to-green-100 rounded-2xl p-8 border border-emerald-200 shadow-xl">
              <h2 className="text-2xl font-bold text-emerald-800 mb-6 text-center">
                📊 Nutrition Report Card
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-emerald-700">Actual vs Target</h3>
                  {[
                    { name: 'Calories', actual: totalMacros.calories, target: dailyTargets.calories, color: 'emerald' },
                    { name: 'Protein', actual: totalMacros.protein, target: dailyTargets.protein, color: 'blue' },
                    { name: 'Carbs', actual: totalMacros.carbs, target: dailyTargets.carbs, color: 'amber' },
                    { name: 'Fats', actual: totalMacros.fats, target: dailyTargets.fats, color: 'rose' }
                  ].map((macro) => (
                    <div key={macro.name} className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="font-medium text-gray-700">{macro.name}</span>
                        <span className="text-gray-600">
                          {macro.actual.toFixed(1)}/{macro.target}{macro.name === 'Calories' ? '' : 'g'}
                        </span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${getProgressPercentage(macro.actual, macro.target)}%` }}
                          transition={{ duration: 1, delay: 1.4 }}
                          className={`h-2 rounded-full bg-${macro.color}-500`}
                        />
                      </div>
                    </div>
                  ))}
                </div>
                <div className="text-center">
                  <div className="text-6xl mb-4">
                    {getProgressPercentage(totalMacros.calories, dailyTargets.calories) >= 80 ? '🎉' : '📈'}
                  </div>
                  <h3 className="text-xl font-bold text-emerald-800 mb-2">
                    {getProgressPercentage(totalMacros.calories, dailyTargets.calories) >= 80 
                      ? 'Great job! You\'re on track!' 
                      : 'Keep going! You\'re making progress!'}
                  </h3>
                  <p className="text-emerald-600">
                    You've achieved {Math.round(getProgressPercentage(totalMacros.calories, dailyTargets.calories))}% of your daily goals
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Add Meal Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/40" onClick={() => setIsModalOpen(false)} />
          <div className="relative w-full max-w-3xl bg-white/95 backdrop-blur-sm rounded-2xl border border-emerald-200 shadow-2xl p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold text-emerald-800">Add Meal</h3>
              <button onClick={() => setIsModalOpen(false)} className="p-2 rounded-lg hover:bg-emerald-50">
                <X className="w-5 h-5 text-emerald-700" />
              </button>
            </div>

            {/* Meal type selector */}
            <div className="mb-4">
              <div className="grid grid-cols-4 gap-2">
                {['breakfast','lunch','dinner','snack'].map(t => (
                  <button
                    key={t}
                    onClick={() => setNewMealType(t)}
                    className={`py-2 rounded-xl border text-sm font-semibold ${newMealType===t ? 'bg-emerald-600 text-white border-emerald-700' : 'bg-white border-emerald-200 text-emerald-700 hover:bg-emerald-50'}`}
                  >
                    {t.charAt(0).toUpperCase()+t.slice(1)}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Food search and list */}
              <div>
                <div className="relative mb-3">
                  <Search className="w-5 h-5 text-emerald-500 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    value={foodSearch}
                    onChange={(e)=>setFoodSearch(e.target.value)}
                    placeholder="Search foods..."
                    className="w-full pl-10 pr-3 py-2 rounded-xl border-2 border-emerald-200 focus:border-emerald-500 focus:outline-none"
                  />
                </div>
                <div className="max-h-64 overflow-auto space-y-2">
                  {filteredFoods.map(food => (
                    <div key={food.id} className="flex items-center justify-between p-3 rounded-xl border border-emerald-200 hover:border-emerald-300">
                      <div className="flex items-center space-x-3">
                        <span className="text-2xl">{food.emoji}</span>
                        <div>
                          <div className="font-semibold text-emerald-800">{food.name}</div>
                          <div className="text-xs text-gray-600">{food.calories} cal • {food.protein}g P • {food.carbs}g C • {food.fats}g F (per 100g)</div>
                        </div>
                      </div>
                      <button onClick={()=>addItemToSelection(food)} className="px-3 py-1 text-sm bg-emerald-600 text-white rounded-lg hover:bg-emerald-700">Add</button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Selected items */}
              <div>
                <div className="font-semibold text-emerald-800 mb-2">Selected Items</div>
                {selectedItems.length === 0 ? (
                  <div className="p-4 rounded-xl border border-emerald-200 text-sm text-gray-600">No items selected yet.</div>
                ) : (
                  <div className="space-y-3 max-h-64 overflow-auto">
                    {selectedItems.map(it => {
                      const scaled = scaleMacros(it, it.grams)
                      return (
                        <div key={it.id} className="p-3 rounded-xl border border-emerald-200">
                          <div className="flex items-center justify-between">
                            <div className="font-semibold text-emerald-800">{it.name}</div>
                            <button onClick={()=>removeItem(it.id)} className="text-red-500 hover:text-red-700 text-sm">Remove</button>
                          </div>
                          <div className="flex items-center gap-3 mt-2">
                            <label className="text-xs text-gray-600">Grams</label>
                            <input type="number" value={it.grams} onChange={(e)=>updateItemGrams(it.id, e.target.value)} className="w-24 px-2 py-1 rounded-lg border border-emerald-200 focus:border-emerald-500 focus:outline-none text-sm" />
                            <div className="ml-auto text-xs text-gray-700">{scaled.calories} cal • {scaled.protein}g P • {scaled.carbs}g C • {scaled.fats}g F</div>
                          </div>
                        </div>
                      )
                    })}
                  </div>
                )}
              </div>
            </div>

            {/* Actions */}
            <div className="mt-5 flex justify-end gap-3">
              <button onClick={()=>setIsModalOpen(false)} className="px-4 py-2 rounded-xl border border-emerald-200 text-emerald-700 hover:bg-emerald-50">Cancel</button>
              <button onClick={saveMealFromSelection} disabled={!selectedItems.length} className="px-4 py-2 rounded-xl bg-emerald-600 text-white font-semibold hover:bg-emerald-700 disabled:opacity-50">Save Meal</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default MealDiary
