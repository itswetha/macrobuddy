import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowLeft, Plus, Edit3, Trash2, Clock, TrendingUp } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

const MealDiary = () => {
  const navigate = useNavigate()
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0])

  // Sample meal data
  const [meals, setMeals] = useState([
    {
      id: 1,
      time: '08:00',
      type: 'breakfast',
      foods: [
        { name: 'Oatmeal', calories: 300, protein: 10, carbs: 54, fats: 6 },
        { name: 'Banana', calories: 89, protein: 1, carbs: 23, fats: 0.3 },
        { name: 'Almonds', calories: 164, protein: 6, carbs: 6, fats: 14 }
      ],
      totalCalories: 553,
      totalProtein: 17,
      totalCarbs: 83,
      totalFats: 20.3
    },
    {
      id: 2,
      time: '12:30',
      type: 'lunch',
      foods: [
        { name: 'Grilled Chicken', calories: 231, protein: 43, carbs: 0, fats: 5 },
        { name: 'Brown Rice', calories: 111, protein: 3, carbs: 23, fats: 1 },
        { name: 'Broccoli', calories: 34, protein: 3, carbs: 7, fats: 0.4 }
      ],
      totalCalories: 376,
      totalProtein: 49,
      totalCarbs: 30,
      totalFats: 6.4
    },
    {
      id: 3,
      time: '15:00',
      type: 'snack',
      foods: [
        { name: 'Greek Yogurt', calories: 100, protein: 17, carbs: 6, fats: 0.4 },
        { name: 'Berries', calories: 50, protein: 1, carbs: 12, fats: 0.5 }
      ],
      totalCalories: 150,
      totalProtein: 18,
      totalCarbs: 18,
      totalFats: 0.9
    },
    {
      id: 4,
      time: '19:00',
      type: 'dinner',
      foods: [
        { name: 'Salmon', calories: 208, protein: 25, carbs: 0, fats: 12 },
        { name: 'Sweet Potato', calories: 86, protein: 2, carbs: 20, fats: 0.1 },
        { name: 'Asparagus', calories: 20, protein: 2, carbs: 4, fats: 0.2 }
      ],
      totalCalories: 314,
      totalProtein: 29,
      totalCarbs: 24,
      totalFats: 12.3
    }
  ])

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

  const getTotalMacros = () => {
    return meals.reduce((totals, meal) => ({
      calories: totals.calories + meal.totalCalories,
      protein: totals.protein + meal.totalProtein,
      carbs: totals.carbs + meal.totalCarbs,
      fats: totals.fats + meal.totalFats
    }), { calories: 0, protein: 0, carbs: 0, fats: 0 })
  }

  const totalMacros = getTotalMacros()
  const dailyTargets = { calories: 2200, protein: 120, carbs: 220, fats: 80 }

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
                          className="p-2 text-red-500 hover:text-red-700 transition-colors"
                        >
                          <Trash2 className="w-5 h-5" />
                        </motion.button>
                      </div>
                    </div>
                    
                    {/* Food items */}
                    <div className="space-y-3 mb-4">
                      {meal.foods.map((food, foodIndex) => (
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
                          <span className="text-emerald-600 font-medium">{meal.totalCalories} cal</span>
                          <span className="text-blue-600">{meal.totalProtein}g protein</span>
                          <span className="text-amber-600">{meal.totalCarbs}g carbs</span>
                          <span className="text-rose-600">{meal.totalFats}g fats</span>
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
    </div>
  )
}

export default MealDiary
