import { useStrategies } from '../context/StrategyContext'
import StrategyCard from './StrategyCard'
import { TrendingUp, DollarSign, Activity, Zap } from 'lucide-react'

export default function Dashboard() {
  const { strategies } = useStrategies()
  
  const activeStrategies = strategies.filter(s => s.isActive)
  const totalValue = strategies.reduce((acc, s) => acc + parseFloat(s.amount || 0), 0)
  const totalTrades = strategies.reduce((acc, s) => acc + (s.trades || 0), 0)

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-400">Active Strategies</p>
              <p className="text-2xl sm:text-3xl font-bold text-text-light mt-1">{activeStrategies.length}</p>
            </div>
            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
              <Activity className="w-6 h-6 text-primary" />
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-400">Total Value</p>
              <p className="text-2xl sm:text-3xl font-bold text-text-light mt-1">{totalValue.toFixed(2)} OKB</p>
            </div>
            <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center">
              <DollarSign className="w-6 h-6 text-accent" />
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-400">Total Trades</p>
              <p className="text-2xl sm:text-3xl font-bold text-text-light mt-1">{totalTrades}</p>
            </div>
            <div className="w-12 h-12 bg-success/10 rounded-lg flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-success" />
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-400">Gas Saved</p>
              <p className="text-2xl sm:text-3xl font-bold text-text-light mt-1">0.45 OKB</p>
            </div>
            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
              <Zap className="w-6 h-6 text-primary" />
            </div>
          </div>
        </div>
      </div>

      <div>
        <h2 className="text-xl sm:text-2xl font-bold text-text-light mb-4">Your Strategies</h2>
        {strategies.length === 0 ? (
          <div className="card text-center py-12">
            <p className="text-gray-400 mb-4">No strategies created yet</p>
            <p className="text-sm text-gray-500">Create your first automated trading strategy to get started</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {strategies.map(strategy => (
              <StrategyCard key={strategy.id} strategy={strategy} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}