import { useState } from 'react'
import { useStrategies } from '../context/StrategyContext'
import { Play, Pause, Trash2, TrendingUp, TrendingDown, Edit } from 'lucide-react'

export default function StrategyCard({ strategy }) {
  const { updateStrategy, deleteStrategy } = useStrategies()
  const [isEditing, setIsEditing] = useState(false)

  const toggleActive = () => {
    updateStrategy(strategy.id, { isActive: !strategy.isActive })
  }

  const handleDelete = () => {
    if (window.confirm('Are you sure you want to delete this strategy?')) {
      deleteStrategy(strategy.id)
    }
  }

  return (
    <div className={`card ${strategy.isActive ? 'border-primary/30' : 'border-gray-800'}`}>
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-4">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            <h3 className="text-lg font-semibold text-text-light">{strategy.tokenIn} → {strategy.tokenOut}</h3>
            <span className={`px-2 py-1 rounded text-xs font-semibold ${
              strategy.isActive ? 'bg-success/20 text-success' : 'bg-gray-700 text-gray-400'
            }`}>
              {strategy.isActive ? 'Active' : 'Paused'}
            </span>
          </div>
          <p className="text-sm text-gray-400">Amount: {strategy.amount} {strategy.tokenIn}</p>
        </div>
        
        <div className="flex gap-2 w-full sm:w-auto">
          <button
            onClick={toggleActive}
            className="flex-1 sm:flex-none p-2 bg-bg hover:bg-gray-800 rounded-md transition-all duration-150"
            title={strategy.isActive ? 'Pause' : 'Activate'}
          >
            {strategy.isActive ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
          </button>
          <button
            onClick={() => setIsEditing(!isEditing)}
            className="flex-1 sm:flex-none p-2 bg-bg hover:bg-gray-800 rounded-md transition-all duration-150"
            title="Edit"
          >
            <Edit className="w-5 h-5" />
          </button>
          <button
            onClick={handleDelete}
            className="flex-1 sm:flex-none p-2 bg-bg hover:bg-error/20 text-error rounded-md transition-all duration-150"
            title="Delete"
          >
            <Trash2 className="w-5 h-5" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-4">
        <div>
          <p className="text-xs text-gray-400 mb-1">Take Profit</p>
          <div className="flex items-center gap-1 text-success">
            <TrendingUp className="w-4 h-4" />
            <span className="font-semibold">{strategy.takeProfit}%</span>
          </div>
        </div>
        <div>
          <p className="text-xs text-gray-400 mb-1">Stop Loss</p>
          <div className="flex items-center gap-1 text-error">
            <TrendingDown className="w-4 h-4" />
            <span className="font-semibold">{strategy.stopLoss}%</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 text-sm">
        <div>
          <p className="text-gray-400">Slippage</p>
          <p className="font-semibold text-text-light">{strategy.slippage}%</p>
        </div>
        <div>
          <p className="text-gray-400">Priority Fee</p>
          <p className="font-semibold text-text-light">{strategy.priorityFee} Gwei</p>
        </div>
      </div>

      {strategy.trades > 0 && (
        <div className="mt-4 pt-4 border-t border-gray-800">
          <div className="flex justify-between text-sm">
            <span className="text-gray-400">Trades Executed</span>
            <span className="font-semibold text-text-light">{strategy.trades}</span>
          </div>
        </div>
      )}
    </div>
  )
}