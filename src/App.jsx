import { useState } from 'react'
import Header from './components/Header'
import Dashboard from './components/Dashboard'
import CreateStrategy from './components/CreateStrategy'
import Analytics from './components/Analytics'
import { StrategyProvider } from './context/StrategyContext'

function App() {
  const [activeTab, setActiveTab] = useState('dashboard')

  return (
    <StrategyProvider>
      <div className="min-h-screen bg-bg">
        <Header />
        
        <main className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-8">
          <div className="mb-8">
            <nav className="flex flex-wrap gap-2 sm:gap-4 border-b border-gray-800">
              <button
                onClick={() => setActiveTab('dashboard')}
                className={`px-4 sm:px-6 py-3 font-semibold transition-all duration-150 border-b-2 ${
                  activeTab === 'dashboard'
                    ? 'border-primary text-primary'
                    : 'border-transparent text-gray-400 hover:text-text-light'
                }`}
              >
                Dashboard
              </button>
              <button
                onClick={() => setActiveTab('create')}
                className={`px-4 sm:px-6 py-3 font-semibold transition-all duration-150 border-b-2 ${
                  activeTab === 'create'
                    ? 'border-primary text-primary'
                    : 'border-transparent text-gray-400 hover:text-text-light'
                }`}
              >
                Create Strategy
              </button>
              <button
                onClick={() => setActiveTab('analytics')}
                className={`px-4 sm:px-6 py-3 font-semibold transition-all duration-150 border-b-2 ${
                  activeTab === 'analytics'
                    ? 'border-primary text-primary'
                    : 'border-transparent text-gray-400 hover:text-text-light'
                }`}
              >
                Analytics
              </button>
            </nav>
          </div>

          {activeTab === 'dashboard' && <Dashboard />}
          {activeTab === 'create' && <CreateStrategy />}
          {activeTab === 'analytics' && <Analytics />}
        </main>
      </div>
    </StrategyProvider>
  )
}

export default App