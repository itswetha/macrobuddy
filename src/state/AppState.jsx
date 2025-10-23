import { createContext, useContext, useEffect, useMemo, useState } from 'react'

const STORAGE_KEY = 'macrobuddy_app_state_v1'

const defaultState = {
  auth: {
    isAuthenticated: false,
    username: '',
    lastLoginAt: null,
    activity: [], // {type:'success'|'error', time: string, action: string}
  },
  targets: {
    calories: null,
    protein: null,
    carbs: null,
    fats: null,
    bmr: null,
    tdee: null,
    updatedAt: null,
  },
  diaryByDate: {
    // 'YYYY-MM-DD': { meals: [ { id, time, type, foods: [{name, calories, protein, carbs, fats}] } ] }
  },
  streaks: {
    current: 0,
    longest: 0,
    lastActiveDate: null,
    // set of dates with activity
    activeDates: {},
  },
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return defaultState
    const parsed = JSON.parse(raw)
    return { ...defaultState, ...parsed }
  } catch {
    return defaultState
  }
}

function saveState(state) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
}

function formatDate(d) {
  const dt = typeof d === 'string' ? new Date(d) : d
  const y = dt.getFullYear()
  const m = String(dt.getMonth() + 1).padStart(2, '0')
  const day = String(dt.getDate()).padStart(2, '0')
  return `${y}-${m}-${day}`
}

function isYesterday(dateStr, todayStr) {
  const d = new Date(dateStr)
  const t = new Date(todayStr)
  const diff = (t - d) / (1000 * 60 * 60 * 24)
  return Math.round(diff) === 1
}

const AppStateContext = createContext(null)

export function AppStateProvider({ children }) {
  const [state, setState] = useState(loadState)

  useEffect(() => {
    saveState(state)
  }, [state])

  const login = (username, password) => {
    // Simple validation: demo user
    const valid = (username === 'demo' && password === 'demo123') || (username && password.length >= 4)
    const time = new Date().toISOString()
    if (valid) {
      setState(prev => ({
        ...prev,
        auth: {
          isAuthenticated: true,
          username,
          lastLoginAt: time,
          activity: [
            { type: 'success', time: 'just now', action: 'Login successful' },
            ...prev.auth.activity.slice(0, 9),
          ],
        },
      }))
      touchStreak()
      return { ok: true }
    } else {
      setState(prev => ({
        ...prev,
        auth: {
          ...prev.auth,
          activity: [
            { type: 'error', time: 'just now', action: 'Failed login attempt' },
            ...prev.auth.activity.slice(0, 9),
          ],
        },
      }))
      return { ok: false, message: 'Invalid credentials' }
    }
  }

  const logout = () => {
    setState(prev => ({
      ...prev,
      auth: { isAuthenticated: false, username: '', lastLoginAt: null, activity: prev.auth.activity },
    }))
  }

  const saveTargets = (targets) => {
    setState(prev => ({
      ...prev,
      targets: { ...targets, updatedAt: new Date().toISOString() },
    }))
    touchStreak()
  }

  const getDay = (dateStr) => {
    const key = formatDate(dateStr ? new Date(dateStr) : new Date())
    return key
  }

  const addMeal = (dateStr, meal) => {
    const key = getDay(dateStr)
    setState(prev => {
      const existing = prev.diaryByDate[key] || { meals: [] }
      const meals = [...existing.meals, { ...meal, id: crypto.randomUUID() }]
      return { ...prev, diaryByDate: { ...prev.diaryByDate, [key]: { meals } } }
    })
    touchStreak()
  }

  const updateMeal = (dateStr, mealId, updater) => {
    const key = getDay(dateStr)
    setState(prev => {
      const existing = prev.diaryByDate[key]
      if (!existing) return prev
      const meals = existing.meals.map(m => (m.id === mealId ? { ...m, ...updater } : m))
      return { ...prev, diaryByDate: { ...prev.diaryByDate, [key]: { meals } } }
    })
  }

  const removeMeal = (dateStr, mealId) => {
    const key = getDay(dateStr)
    setState(prev => {
      const existing = prev.diaryByDate[key]
      if (!existing) return prev
      const meals = existing.meals.filter(m => m.id !== mealId)
      return { ...prev, diaryByDate: { ...prev.diaryByDate, [key]: { meals } } }
    })
  }

  const addFoodToMeal = (dateStr, mealId, food) => {
    const key = getDay(dateStr)
    setState(prev => {
      const existing = prev.diaryByDate[key]
      if (!existing) return prev
      const meals = existing.meals.map(m =>
        m.id === mealId ? { ...m, foods: [...(m.foods || []), food] } : m
      )
      return { ...prev, diaryByDate: { ...prev.diaryByDate, [key]: { meals } } }
    })
    touchStreak()
  }

  const computeTotalsForDate = (dateStr) => {
    const key = getDay(dateStr)
    const day = state.diaryByDate[key]
    const totals = (day?.meals || []).reduce(
      (t, meal) => {
        const foods = meal.foods || []
        for (const f of foods) {
          t.calories += Number(f.calories || 0)
          t.protein += Number(f.protein || 0)
          t.carbs += Number(f.carbs || 0)
          t.fats += Number(f.fats || 0)
        }
        return t
      },
      { calories: 0, protein: 0, carbs: 0, fats: 0 }
    )
    return totals
  }

  const touchStreak = () => {
    setState(prev => {
      const today = formatDate(new Date())
      const activeDates = { ...prev.streaks.activeDates, [today]: true }
      let current = prev.streaks.current
      if (prev.streaks.lastActiveDate === today) {
        // unchanged
      } else if (!prev.streaks.lastActiveDate) {
        current = 1
      } else if (isYesterday(prev.streaks.lastActiveDate, today)) {
        current = prev.streaks.current + 1
      } else {
        current = 1
      }
      const longest = Math.max(prev.streaks.longest, current)
      return {
        ...prev,
        streaks: { current, longest, lastActiveDate: today, activeDates },
      }
    })
  }

  const value = useMemo(
    () => ({
      state,
      login,
      logout,
      saveTargets,
      addMeal,
      updateMeal,
      removeMeal,
      addFoodToMeal,
      computeTotalsForDate,
      touchStreak,
    }),
    [state]
  )

  return <AppStateContext.Provider value={value}>{children}</AppStateContext.Provider>
}

export function useAppState() {
  const ctx = useContext(AppStateContext)
  if (!ctx) throw new Error('useAppState must be used within AppStateProvider')
  return ctx
}


