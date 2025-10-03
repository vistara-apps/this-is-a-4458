import React, { useState } from 'react';
import { useAgent } from '../context/AgentContext';
import { Play, Pause, Square, AlertTriangle, TrendingUp, TrendingDown, Activity, DollarSign } from 'lucide-react';
import AgentCard from './AgentCard';
import RiskMeter from './RiskMeter';
import VistaraStatus from './VistaraStatus';

export default function Dashboard() {
  const { agents, pauseAgent, resumeAgent, stopAgent } = useAgent();
  const [selectedAgent, setSelectedAgent] = useState(null);

  const activeAgents = agents.filter(agent => agent.status === 'active');
  const totalCapital = agents.reduce((sum, agent) => sum + agent.capitalAllocated, 0);
  const totalPnL = agents.reduce((sum, agent) => sum + agent.currentPnL, 0);
  const totalTrades = agents.reduce((sum, agent) => sum + agent.trades.length, 0);

  const getStatusColor = (status) => {
    switch (status) {
      case 'active': return 'text-primary';
      case 'paused': return 'text-warning';
      case 'stopped': return 'text-danger';
      default: return 'text-text-muted';
    }
  };

  const getStatusBg = (status) => {
    switch (status) {
      case 'active': return 'bg-primary/20';
      case 'paused': return 'bg-warning/20';
      case 'stopped': return 'bg-danger/20';
      default: return 'bg-surface';
    }
  };

  if (agents.length === 0) {
    return (
      <div className="text-center py-16">
        <div className="glass rounded-card p-8 max-w-md mx-auto">
          <Activity className="w-16 h-16 mx-auto mb-4 text-text-muted" />
          <h2 className="text-2xl font-semibold mb-2">No Agents Deployed</h2>
          <p className="text-text-muted mb-6">
            Deploy your first AI trading agent to start monitoring performance
          </p>
          <button className="px-6 py-3 bg-primary hover:bg-primary-hover text-white rounded-lg transition-colors">
            Browse Templates
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Header Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="glass rounded-card p-6">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-primary/20 rounded-lg">
              <Activity className="w-5 h-5 text-primary" />
            </div>
            <div>
              <div className="text-2xl font-bold">{activeAgents.length}</div>
              <div className="text-sm text-text-muted">Active Agents</div>
            </div>
          </div>
        </div>

        <div className="glass rounded-card p-6">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-accent/20 rounded-lg">
              <DollarSign className="w-5 h-5 text-accent" />
            </div>
            <div>
              <div className="text-2xl font-bold">${totalCapital}</div>
              <div className="text-sm text-text-muted">Total Capital</div>
            </div>
          </div>
        </div>

        <div className="glass rounded-card p-6">
          <div className="flex items-center space-x-3">
            <div className={`p-2 rounded-lg ${totalPnL >= 0 ? 'bg-primary/20' : 'bg-danger/20'}`}>
              {totalPnL >= 0 ? (
                <TrendingUp className="w-5 h-5 text-primary" />
              ) : (
                <TrendingDown className="w-5 h-5 text-danger" />
              )}
            </div>
            <div>
              <div className={`text-2xl font-bold ${totalPnL >= 0 ? 'text-primary' : 'text-danger'}`}>
                ${totalPnL >= 0 ? '+' : ''}{totalPnL.toFixed(2)}
              </div>
              <div className="text-sm text-text-muted">Total P&L</div>
            </div>
          </div>
        </div>

        <div className="glass rounded-card p-6">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-surface rounded-lg">
              <Activity className="w-5 h-5 text-text-muted" />
            </div>
            <div>
              <div className="text-2xl font-bold">{totalTrades}</div>
              <div className="text-sm text-text-muted">Total Trades</div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="grid lg:grid-cols-3 gap-8">
        {/* Agents List */}
        <div className="lg:col-span-2 space-y-4">
          <h2 className="text-2xl font-semibold">Your Agents</h2>
          
          <div className="grid gap-6">
            {agents.map((agent) => (
              <AgentCard 
                key={agent.id} 
                agent={agent}
                onPause={() => pauseAgent(agent.id)}
                onResume={() => resumeAgent(agent.id)}
                onStop={() => stopAgent(agent.id)}
                onSelect={() => setSelectedAgent(agent)}
              />
            ))}
          </div>
        </div>

        {/* Vistara Status Sidebar */}
        <div className="space-y-6">
          <VistaraStatus />
        </div>
      </div>

      {/* Agent Detail Modal */}
      {selectedAgent && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="glass rounded-card p-6 max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-semibold">{selectedAgent.name} Details</h2>
              <button
                onClick={() => setSelectedAgent(null)}
                className="p-2 hover:bg-surface-hover rounded-lg transition-colors"
              >
                ×
              </button>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {/* Risk Meters */}
              <div className="space-y-4">
                <h3 className="font-medium">Risk Monitoring</h3>
                <RiskMeter 
                  label="Slippage" 
                  value={Math.random() * 8} 
                  max={selectedAgent.riskSettings.maxSlippage}
                  unit="%" 
                />
                <RiskMeter 
                  label="Impermanent Loss" 
                  value={Math.random() * 4} 
                  max={selectedAgent.riskSettings.maxIL}
                  unit="%" 
                />
                <RiskMeter 
                  label="Gas Usage" 
                  value={Math.random() * 20} 
                  max={50}
                  unit="$/day" 
                />
              </div>

              {/* Recent Trades */}
              <div className="md:col-span-2">
                <h3 className="font-medium mb-4">Recent Trades</h3>
                <div className="space-y-2 max-h-64 overflow-y-auto">
                  {selectedAgent.trades.slice(-10).reverse().map((trade, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-surface/50 rounded-lg">
                      <div className="flex items-center space-x-3">
                        <div className={`w-2 h-2 rounded-full ${trade.profit > 0 ? 'bg-primary' : 'bg-danger'}`} />
                        <div>
                          <div className="text-sm font-medium">
                            {trade.tokenIn} → {trade.tokenOut}
                          </div>
                          <div className="text-xs text-text-muted">
                            {new Date(trade.timestamp).toLocaleTimeString()}
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className={`text-sm font-medium ${trade.profit > 0 ? 'text-primary' : 'text-danger'}`}>
                          {trade.profit > 0 ? '+' : ''}${trade.profit.toFixed(2)}
                        </div>
                        <div className="text-xs text-text-muted">
                          {trade.slippage.toFixed(2)}% slip
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}