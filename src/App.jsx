import React, { useState, useEffect } from 'react';
import { Bot, TrendingUp, Shield, Zap, DollarSign, AlertTriangle, Play, Pause, Square, Wallet, Users, Activity } from 'lucide-react';
import AgentTemplates from './components/AgentTemplates';
import Dashboard from './components/Dashboard';
import ProfitVault from './components/ProfitVault';
import CrewAIManager from './components/CrewAIManager';
import TradingExecution from './components/TradingExecution';
import { AgentProvider } from './context/AgentContext';

function App() {
  const [activeTab, setActiveTab] = useState('templates');
  const [isWalletConnected, setIsWalletConnected] = useState(false);

  const tabs = [
    { id: 'templates', label: 'Agent Templates', icon: Bot },
    { id: 'dashboard', label: 'Dashboard', icon: TrendingUp },
    { id: 'crewai', label: 'CrewAI Manager', icon: Users },
    { id: 'trading', label: 'Trading Execution', icon: Activity },
    { id: 'vault', label: 'Profit Vault', icon: DollarSign },
  ];

  const connectWallet = () => {
    // Simulate wallet connection
    setIsWalletConnected(true);
  };

  const disconnectWallet = () => {
    setIsWalletConnected(false);
  };

  return (
    <AgentProvider>
      <div className="min-h-screen bg-bg">
        {/* Header */}
        <header className="glass border-b border-border">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="flex items-center justify-between h-16">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-primary rounded-lg">
                  <Bot className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h1 className="text-xl font-semibold text-text">AgentFlow</h1>
                  <p className="text-xs text-text-muted">X Layer Trading Agents</p>
                </div>
              </div>

              <div className="flex items-center space-x-4">
                {isWalletConnected ? (
                  <div className="flex items-center space-x-3">
                    <div className="flex items-center space-x-2 px-3 py-2 bg-surface rounded-lg">
                      <div className="w-2 h-2 bg-primary rounded-full"></div>
                      <span className="text-sm font-mono">0x742d...a8b3</span>
                    </div>
                    <button
                      onClick={disconnectWallet}
                      className="px-3 py-2 text-sm text-text-muted hover:text-text"
                    >
                      Disconnect
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={connectWallet}
                    className="flex items-center space-x-2 px-4 py-2 bg-primary hover:bg-primary-hover text-white rounded-lg transition-colors"
                  >
                    <Wallet className="w-4 h-4" />
                    <span>Connect Wallet</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        </header>

        {/* Navigation */}
        <nav className="border-b border-border bg-surface/30">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="flex space-x-8">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center space-x-2 px-4 py-4 border-b-2 transition-colors ${
                      activeTab === tab.id
                        ? 'border-primary text-primary'
                        : 'border-transparent text-text-muted hover:text-text'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span className="font-medium">{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </nav>

        {/* Main Content */}
        <main className="max-w-7xl mx-auto px-6 lg:px-8 py-8">
          {!isWalletConnected ? (
            <div className="text-center py-16">
              <div className="glass rounded-card p-8 max-w-md mx-auto">
                <Wallet className="w-16 h-16 mx-auto mb-4 text-text-muted" />
                <h2 className="text-2xl font-semibold mb-2">Connect Your Wallet</h2>
                <p className="text-text-muted mb-6">
                  Connect your wallet to deploy and manage AI trading agents on X Layer
                </p>
                <button
                  onClick={connectWallet}
                  className="w-full py-3 bg-primary hover:bg-primary-hover text-white rounded-lg transition-colors"
                >
                  Connect Wallet
                </button>
              </div>
            </div>
          ) : (
            <>
              {activeTab === 'templates' && <AgentTemplates />}
              {activeTab === 'dashboard' && <Dashboard />}
              {activeTab === 'crewai' && <CrewAIManager />}
              {activeTab === 'trading' && <TradingExecution />}
              {activeTab === 'vault' && <ProfitVault />}
            </>
          )}
        </main>
      </div>
    </AgentProvider>
  );
}

export default App;