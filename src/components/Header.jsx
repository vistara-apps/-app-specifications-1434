import { ConnectButton } from '@rainbow-me/rainbowkit';
import { Activity } from 'lucide-react';

export default function Header() {
  return (
    <header className="border-b border-gray-800 bg-surface/50 backdrop-blur-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-4">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center">
              <Activity className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl sm:text-2xl font-bold text-text-light">XLayer TradeFlow</h1>
              <p className="text-xs sm:text-sm text-gray-400">Automated DeFi Trading</p>
            </div>
          </div>
          
          <div className="w-full sm:w-auto">
            <ConnectButton />
          </div>
        </div>
      </div>
    </header>
  )
}