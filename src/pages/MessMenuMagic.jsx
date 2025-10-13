import { useState } from 'react'
import { motion } from 'framer-motion'
import { Search, Calculator, ArrowLeft, Plus, Minus } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

const MessMenuMagic = () => {
  const navigate = useNavigate()
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedFoods, setSelectedFoods] = useState([])

  // Sample food database with macro information per 100g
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
    { id: 12, name: 'Spinach', calories: 23, protein: 2.9, carbs: 3.6, fats: 0.4, emoji: '🥬' }
  ]

  const filteredFoods = foodDatabase.filter(food =>
    food.name.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const addFoodToSelection = (food) => {
    const existingFood = selectedFoods.find(f => f.id === food.id)
    if (existingFood) {
      setSelectedFoods(prev => prev.map(f => 
        f.id === food.id ? { ...f, grams: f.grams + 50 } : f
      ))
    } else {
      setSelectedFoods(prev => [...prev, { ...food, grams: 100 }])
    }
  }

  const updateFoodGrams = (foodId, newGrams) => {
    if (newGrams <= 0) {
      setSelectedFoods(prev => prev.filter(f => f.id !== foodId))
      return
    }
    setSelectedFoods(prev => prev.map(f => 
      f.id === foodId ? { ...f, grams: newGrams } : f
    ))
  }

  const removeFood = (foodId) => {
    setSelectedFoods(prev => prev.filter(f => f.id !== foodId))
  }

  const calculateMacros = (food, grams) => {
    const multiplier = grams / 100
    return {
      calories: Math.round(food.calories * multiplier),
      protein: Math.round(food.protein * multiplier * 10) / 10,
      carbs: Math.round(food.carbs * multiplier * 10) / 10,
      fats: Math.round(food.fats * multiplier * 10) / 10
    }
  }

  const getTotalMacros = () => {
    return selectedFoods.reduce((totals, food) => {
      const macros = calculateMacros(food, food.grams)
      return {
        calories: totals.calories + macros.calories,
        protein: totals.protein + macros.protein,
        carbs: totals.carbs + macros.carbs,
        fats: totals.fats + macros.fats
      }
    }, { calories: 0, protein: 0, carbs: 0, fats: 0 })
  }

  const totalMacros = getTotalMacros()

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Background with food ingredients */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-5"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1546554137-f86b9593a222?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80')`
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
              🍲 Mess Menu Magic
            </h1>
            <p className="text-lg text-emerald-600">
              Smart Food Calculator
            </p>
          </div>
        </motion.div>

        <div className="max-w-6xl mx-auto">
          {/* Search Bar */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="mb-8"
          >
            <div className="relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-emerald-500 w-6 h-6" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search for foods..."
                className="w-full pl-12 pr-4 py-4 text-lg rounded-2xl border-2 border-emerald-200 focus:border-emerald-500 focus:outline-none transition-colors shadow-md"
              />
            </div>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Food Database */}
            <motion.div
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.6 }}
            >
              <h2 className="text-2xl font-bold text-emerald-800 mb-6">
                Food Database
              </h2>
              <div className="space-y-4 max-h-96 overflow-y-auto">
                {filteredFoods.map((food) => (
                  <motion.div
                    key={food.id}
                    whileHover={{ scale: 1.02, y: -2 }}
                    className="bg-white/90 backdrop-blur-sm rounded-2xl p-4 border border-emerald-200 hover:border-emerald-300 shadow-lg hover:shadow-xl transition-all duration-300"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        <span className="text-3xl">{food.emoji}</span>
                        <div>
                          <h3 className="font-semibold text-emerald-800">{food.name}</h3>
                          <p className="text-sm text-gray-600">
                            {food.calories} cal • {food.protein}g protein • {food.carbs}g carbs • {food.fats}g fats
                          </p>
                          <p className="text-xs text-gray-500">per 100g</p>
                        </div>
                      </div>
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={() => addFoodToSelection(food)}
                        className="p-2 bg-emerald-500 text-white rounded-xl hover:bg-emerald-600 transition-colors"
                      >
                        <Plus className="w-5 h-5" />
                      </motion.button>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Selected Foods & Calculator */}
            <motion.div
              initial={{ x: 20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.6, duration: 0.6 }}
            >
              <h2 className="text-2xl font-bold text-emerald-800 mb-6">
                Your Meal
              </h2>
              
              {selectedFoods.length === 0 ? (
                <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-8 text-center border border-emerald-200">
                  <Calculator className="w-16 h-16 text-emerald-400 mx-auto mb-4" />
                  <p className="text-gray-600">Add foods to calculate your macros</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {selectedFoods.map((food) => {
                    const macros = calculateMacros(food, food.grams)
                    return (
                      <motion.div
                        key={food.id}
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        className="bg-white/90 backdrop-blur-sm rounded-2xl p-4 border border-emerald-200 shadow-lg"
                      >
                        <div className="flex items-center justify-between mb-3">
                          <div className="flex items-center space-x-3">
                            <span className="text-2xl">{food.emoji}</span>
                            <div>
                              <h3 className="font-semibold text-emerald-800">{food.name}</h3>
                              <p className="text-sm text-gray-600">{food.grams}g</p>
                            </div>
                          </div>
                          <motion.button
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            onClick={() => removeFood(food.id)}
                            className="p-1 text-red-500 hover:text-red-700 transition-colors"
                          >
                            <Minus className="w-5 h-5" />
                          </motion.button>
                        </div>
                        
                        {/* Grams Input */}
                        <div className="flex items-center space-x-2 mb-3">
                          <label className="text-sm font-medium text-gray-700">Grams:</label>
                          <input
                            type="number"
                            value={food.grams}
                            onChange={(e) => updateFoodGrams(food.id, parseInt(e.target.value) || 0)}
                            className="w-20 px-2 py-1 rounded-lg border border-emerald-200 focus:border-emerald-500 focus:outline-none text-sm"
                          />
                        </div>
                        
                        {/* Macro Bars */}
                        <div className="space-y-2">
                          <div className="flex items-center justify-between text-sm">
                            <span className="text-emerald-600 font-medium">Calories: {macros.calories}</span>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-2">
                            <motion.div
                              initial={{ width: 0 }}
                              animate={{ width: `${Math.min((macros.calories / 500) * 100, 100)}%` }}
                              transition={{ duration: 0.8 }}
                              className="bg-gradient-to-r from-emerald-400 to-emerald-600 h-2 rounded-full"
                            />
                          </div>
                          
                          <div className="grid grid-cols-3 gap-2 text-xs">
                            <div className="text-center">
                              <div className="text-blue-600 font-medium">{macros.protein}g</div>
                              <div className="text-gray-500">Protein</div>
                            </div>
                            <div className="text-center">
                              <div className="text-amber-600 font-medium">{macros.carbs}g</div>
                              <div className="text-gray-500">Carbs</div>
                            </div>
                            <div className="text-center">
                              <div className="text-rose-600 font-medium">{macros.fats}g</div>
                              <div className="text-gray-500">Fats</div>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    )
                  })}
                  
                  {/* Total Macros */}
                  <motion.div
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.8, duration: 0.6 }}
                    className="bg-gradient-to-br from-emerald-50 to-green-100 rounded-2xl p-6 border border-emerald-200"
                  >
                    <h3 className="text-xl font-bold text-emerald-800 mb-4 text-center">
                      Total Macros
                    </h3>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="text-center">
                        <div className="text-3xl font-bold text-emerald-600">{totalMacros.calories}</div>
                        <div className="text-sm text-gray-600">Total Calories</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-blue-600">{totalMacros.protein}g</div>
                        <div className="text-sm text-gray-600">Protein</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-amber-600">{totalMacros.carbs}g</div>
                        <div className="text-sm text-gray-600">Carbs</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-rose-600">{totalMacros.fats}g</div>
                        <div className="text-sm text-gray-600">Fats</div>
                      </div>
                    </div>
                  </motion.div>
                </div>
              )}
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default MessMenuMagic
