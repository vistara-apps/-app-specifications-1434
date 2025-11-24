import { createContext, useContext, useState, useEffect } from 'react'

const StrategyContext = createContext()

export function StrategyProvider({ children }) {
  const [strategies, setStrategies] = useState(() => {
    const saved = localStorage.getItem('xlayer-strategies')
    return saved ? JSON.parse(saved) : []
  })

  useEffect(() => {
    localStorage.setItem('xlayer-strategies', JSON.stringify(strategies))
  }, [strategies])

  const addStrategy = (strategy) => {
    setStrategies(prev => [...prev, strategy])
  }

  const updateStrategy = (id, updates) => {
    setStrategies(prev =>
      prev.map(s => s.id === id ? { ...s, ...updates } : s)
    )
  }

  const deleteStrategy = (id) => {
    setStrategies(prev => prev.filter(s => s.id !== id))
  }

  return (
    <StrategyContext.Provider value={{ strategies, addStrategy, updateStrategy, deleteStrategy }}>
      {children}
    </StrategyContext.Provider>
  )
}

export function useStrategies() {
  const context = useContext(StrategyContext)
  if (!context) {
    throw new Error('useStrategies must be used within StrategyProvider')
  }
  return context
}