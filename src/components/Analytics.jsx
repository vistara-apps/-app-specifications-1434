import { useStrategies } from '../context/StrategyContext'
import { TrendingUp, DollarSign, Zap, Activity } from 'lucide-react'

export default function Analytics() {
  const { strategies } = useStrategies()
  
  const totalTrades = strategies.reduce((acc, s) => acc + (s.trades || 0), 0)
  const totalVolume = strategies.reduce((acc, s) => acc + parseFloat(s.amount || 0) * (s.trades || 0), 0)
  const avgGasSaved = 0.45

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <div className="card">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-gray-400">Total Trades</h3>
            <Activity className="w-5 h-5 text-primary" />
          </div>
          <p className="text-3xl font-bold text-text-light">{totalTrades}</p>
          <p className="text-sm text-success mt-2">+12% from last week</p>
        </div>

        <div className="card">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-gray-400">Total Volume</h3>
            <DollarSign className="w-5 h-5 text-accent" />
          </div>
          <p className="text-3xl font-bold text-text-light">{totalVolume.toFixed(2)} OKB</p>
          <p className="text-sm text-success mt-2">+8% from last week</p>
        </div>

        <div className="card">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-gray-400">Gas Saved</h3>
            <Zap className="w-5 h-5 text-success" />
          </div>
          <p className="text-3xl font-bold text-text-light">{avgGasSaved} OKB</p>
          <p className="text-sm text-gray-400 mt-2">vs manual trading</p>
        </div>
      </div>

      <div className="card">
        <h3 className="text-xl font-bold text-text-light mb-4">Recent Trades</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-800">
                <th className="text-left py-3 px-2 text-sm font-semibold text-gray-400">Time</th>
                <th className="text-left py-3 px-2 text-sm font-semibold text-gray-400">Pair</th>
                <th className="text-left py-3 px-2 text-sm font-semibold text-gray-400">Amount</th>
                <th className="text-left py-3 px-2 text-sm font-semibold text-gray-400">Type</th>
                <th className="text-left py-3 px-2 text-sm font-semibold text-gray-400">Status</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-800/50">
                <td className="py-3 px-2 text-sm text-gray-300">2 min ago</td>
                <td className="py-3 px-2 text-sm font-semibold text-text-light">OKB/USDT</td>
                <td className="py-3 px-2 text-sm text-text-light">10.5 OKB</td>
                <td className="py-3 px-2">
                  <span className="px-2 py-1 bg-success/20 text-success text-xs rounded">Take Profit</span>
                </td>
                <td className="py-3 px-2">
                  <span className="px-2 py-1 bg-success/20 text-success text-xs rounded">Success</span>
                </td>
              </tr>
              <tr className="border-b border-gray-800/50">
                <td className="py-3 px-2 text-sm text-gray-300">15 min ago</td>
                <td className="py-3 px-2 text-sm font-semibold text-text-light">ETH/USDC</td>
                <td className="py-3 px-2 text-sm text-text-light">0.5 ETH</td>
                <td className="py-3 px-2">
                  <span className="px-2 py-1 bg-error/20 text-error text-xs rounded">Stop Loss</span>
                </td>
                <td className="py-3 px-2">
                  <span className="px-2 py-1 bg-success/20 text-success text-xs rounded">Success</span>
                </td>
              </tr>
              <tr>
                <td className="py-3 px-2 text-sm text-gray-300">1 hour ago</td>
                <td className="py-3 px-2 text-sm font-semibold text-text-light">USDT/OKB</td>
                <td className="py-3 px-2 text-sm text-text-light">100 USDT</td>
                <td className="py-3 px-2">
                  <span className="px-2 py-1 bg-primary/20 text-primary text-xs rounded">Auto Swap</span>
                </td>
                <td className="py-3 px-2">
                  <span className="px-2 py-1 bg-success/20 text-success text-xs rounded">Success</span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <div className="card">
        <h3 className="text-xl font-bold text-text-light mb-4">Performance Metrics</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div>
            <p className="text-sm text-gray-400 mb-2">Success Rate</p>
            <div className="flex items-center gap-3">
              <div className="flex-1 bg-bg rounded-full h-3 overflow-hidden">
                <div className="bg-success h-full" style={{ width: '94%' }}></div>
              </div>
              <span className="text-sm font-semibold text-text-light">94%</span>
            </div>
          </div>
          <div>
            <p className="text-sm text-gray-400 mb-2">Average Execution Time</p>
            <div className="flex items-center gap-3">
              <div className="flex-1 bg-bg rounded-full h-3 overflow-hidden">
                <div className="bg-primary h-full" style={{ width: '78%' }}></div>
              </div>
              <span className="text-sm font-semibold text-text-light">1.2s</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}