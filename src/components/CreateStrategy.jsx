import { useState } from 'react'
import { useStrategies } from '../context/StrategyContext'
import { useAccount } from 'wagmi'
import { AlertCircle, CheckCircle } from 'lucide-react'

export default function CreateStrategy() {
  const { address, isConnected } = useAccount()
  const { addStrategy } = useStrategies()
  const [showSuccess, setShowSuccess] = useState(false)
  
  const [formData, setFormData] = useState({
    tokenIn: 'OKB',
    tokenOut: 'USDT',
    amount: '',
    slippage: '0.5',
    takeProfit: '5',
    stopLoss: '3',
    priorityFee: '1'
  })

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    if (!isConnected) {
      alert('Please connect your wallet first')
      return
    }

    const strategy = {
      id: Date.now().toString(),
      ...formData,
      isActive: true,
      createdAt: new Date().toISOString(),
      trades: 0
    }

    addStrategy(strategy)
    setShowSuccess(true)
    
    setTimeout(() => {
      setShowSuccess(false)
      setFormData({
        tokenIn: 'OKB',
        tokenOut: 'USDT',
        amount: '',
        slippage: '0.5',
        takeProfit: '5',
        stopLoss: '3',
        priorityFee: '1'
      })
    }, 2000)
  }

  return (
    <div className="max-w-3xl mx-auto">
      <div className="card">
        <h2 className="text-2xl font-bold text-text-light mb-6">Create New Strategy</h2>
        
        {!isConnected && (
          <div className="mb-6 p-4 bg-accent/10 border border-accent/30 rounded-md flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold text-accent">Wallet Not Connected</p>
              <p className="text-sm text-gray-300 mt-1">Please connect your OKX Wallet to create strategies</p>
            </div>
          </div>
        )}

        {showSuccess && (
          <div className="mb-6 p-4 bg-success/10 border border-success/30 rounded-md flex items-start gap-3">
            <CheckCircle className="w-5 h-5 text-success flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold text-success">Strategy Created!</p>
              <p className="text-sm text-gray-300 mt-1">Your automated trading strategy is now active</p>
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-text-light mb-2">
                Token In
              </label>
              <select
                name="tokenIn"
                value={formData.tokenIn}
                onChange={handleChange}
                className="input-field"
                required
              >
                <option value="OKB">OKB</option>
                <option value="USDT">USDT</option>
                <option value="USDC">USDC</option>
                <option value="ETH">ETH</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-text-light mb-2">
                Token Out
              </label>
              <select
                name="tokenOut"
                value={formData.tokenOut}
                onChange={handleChange}
                className="input-field"
                required
              >
                <option value="USDT">USDT</option>
                <option value="USDC">USDC</option>
                <option value="OKB">OKB</option>
                <option value="ETH">ETH</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-text-light mb-2">
              Amount
            </label>
            <input
              type="number"
              name="amount"
              value={formData.amount}
              onChange={handleChange}
              placeholder="0.00"
              step="0.01"
              min="0"
              className="input-field"
              required
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-text-light mb-2">
                Take Profit (%)
              </label>
              <input
                type="number"
                name="takeProfit"
                value={formData.takeProfit}
                onChange={handleChange}
                placeholder="5"
                step="0.1"
                min="0"
                className="input-field"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-text-light mb-2">
                Stop Loss (%)
              </label>
              <input
                type="number"
                name="stopLoss"
                value={formData.stopLoss}
                onChange={handleChange}
                placeholder="3"
                step="0.1"
                min="0"
                className="input-field"
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-text-light mb-2">
                Slippage Tolerance (%)
              </label>
              <input
                type="number"
                name="slippage"
                value={formData.slippage}
                onChange={handleChange}
                placeholder="0.5"
                step="0.1"
                min="0"
                max="50"
                className="input-field"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-text-light mb-2">
                Priority Fee (Gwei)
              </label>
              <input
                type="number"
                name="priorityFee"
                value={formData.priorityFee}
                onChange={handleChange}
                placeholder="1"
                step="0.1"
                min="0"
                className="input-field"
                required
              />
            </div>
          </div>

          <div className="pt-4">
            <button
              type="submit"
              disabled={!isConnected}
              className="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Create Strategy
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}