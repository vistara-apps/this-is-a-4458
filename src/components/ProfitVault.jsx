import React, { useState } from 'react';
import { useAgent } from '../context/AgentContext';
import { DollarSign, TrendingUp, Download, Settings, RotateCcw } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export default function ProfitVault() {
  const { agents } = useAgent();
  const [autoCompound, setAutoCompound] = useState(false);
  const [showWithdrawModal, setShowWithdrawModal] = useState(false);
  
  // Calculate vault metrics
  const totalProfits = agents.reduce((sum, agent) => sum + Math.max(agent.currentPnL, 0), 0);
  const totalFees = totalProfits * 0.1; // 10% platform fee
  const availableBalance = totalProfits - totalFees;
  
  // Generate mock historical data
  const chartData = Array.from({ length: 30 }, (_, i) => ({
    day: i + 1,
    profit: Math.max(0, (i * 2) + Math.random() * 10 - 5),
    fees: Math.max(0, (i * 0.2) + Math.random() * 1 - 0.5)
  }));

  const handleWithdraw = () => {
    // Simulate withdrawal
    alert(`Withdrew $${availableBalance.toFixed(2)} to your wallet!`);
    setShowWithdrawModal(false);
  };

  if (agents.length === 0) {
    return (
      <div className="text-center py-16">
        <div className="glass rounded-card p-8 max-w-md mx-auto">
          <DollarSign className="w-16 h-16 mx-auto mb-4 text-text-muted" />
          <h2 className="text-2xl font-semibold mb-2">No Profits Yet</h2>
          <p className="text-text-muted">
            Deploy trading agents to start earning profits that will appear in your vault
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Profit Vault</h1>
          <p className="text-text-muted">Track and manage your trading profits</p>
        </div>
        
        <div className="flex items-center space-x-3">
          <button
            onClick={() => setAutoCompound(!autoCompound)}
            className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors ${
              autoCompound 
                ? 'bg-primary text-white' 
                : 'border border-border hover:bg-surface-hover'
            }`}
          >
            <RotateCcw className="w-4 h-4" />
            <span>{autoCompound ? 'Auto-Compound ON' : 'Auto-Compound OFF'}</span>
          </button>
          
          <button
            onClick={() => setShowWithdrawModal(true)}
            disabled={availableBalance <= 0}
            className="flex items-center space-x-2 px-4 py-2 bg-primary hover:bg-primary-hover disabled:bg-surface disabled:text-text-muted text-white rounded-lg transition-colors"
          >
            <Download className="w-4 h-4" />
            <span>Withdraw</span>
          </button>
        </div>
      </div>

      {/* Vault Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="glass rounded-card p-6">
          <div className="flex items-center space-x-3">
            <div className="p-3 bg-primary/20 rounded-lg">
              <DollarSign className="w-6 h-6 text-primary" />
            </div>
            <div>
              <div className="text-2xl font-bold text-primary">${totalProfits.toFixed(2)}</div>
              <div className="text-sm text-text-muted">Total Profits</div>
            </div>
          </div>
        </div>

        <div className="glass rounded-card p-6">
          <div className="flex items-center space-x-3">
            <div className="p-3 bg-accent/20 rounded-lg">
              <TrendingUp className="w-6 h-6 text-accent" />
            </div>
            <div>
              <div className="text-2xl font-bold">${availableBalance.toFixed(2)}</div>
              <div className="text-sm text-text-muted">Available Balance</div>
            </div>
          </div>
        </div>

        <div className="glass rounded-card p-6">
          <div className="flex items-center space-x-3">
            <div className="p-3 bg-surface rounded-lg">
              <Settings className="w-6 h-6 text-text-muted" />
            </div>
            <div>
              <div className="text-2xl font-bold text-text-muted">${totalFees.toFixed(2)}</div>
              <div className="text-sm text-text-muted">Platform Fees</div>
            </div>
          </div>
        </div>

        <div className="glass rounded-card p-6">
          <div className="flex items-center space-x-3">
            <div className="p-3 bg-primary/20 rounded-lg">
              <TrendingUp className="w-6 h-6 text-primary" />
            </div>
            <div>
              <div className="text-2xl font-bold text-primary">
                {totalProfits > 0 ? '+' : ''}{((totalProfits / 100) * 100).toFixed(1)}%
              </div>
              <div className="text-sm text-text-muted">30-Day ROI</div>
            </div>
          </div>
        </div>
      </div>

      {/* Profit Chart */}
      <div className="glass rounded-card p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold">Profit History</h2>
          <select className="px-3 py-2 bg-surface border border-border rounded-lg text-sm">
            <option>Last 30 days</option>
            <option>Last 7 days</option>
            <option>Last 24 hours</option>
          </select>
        </div>
        
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
              <XAxis 
                dataKey="day" 
                stroke="var(--text-muted)"
                fontSize={12}
              />
              <YAxis 
                stroke="var(--text-muted)"
                fontSize={12}
              />
              <Tooltip 
                contentStyle={{
                  backgroundColor: 'var(--surface)',
                  border: '1px solid var(--border)',
                  borderRadius: '8px'
                }}
              />
              <Line 
                type="monotone" 
                dataKey="profit" 
                stroke="var(--primary)" 
                strokeWidth={2}
                dot={false}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Agent Breakdown */}
      <div className="glass rounded-card p-6">
        <h2 className="text-xl font-semibold mb-6">Profit Breakdown by Agent</h2>
        
        <div className="space-y-4">
          {agents.map((agent) => (
            <div key={agent.id} className="flex items-center justify-between p-4 bg-surface/50 rounded-lg">
              <div className="flex items-center space-x-3">
                <div className={`w-3 h-3 rounded-full ${
                  agent.currentPnL > 0 ? 'bg-primary' : 'bg-danger'
                }`} />
                <div>
                  <div className="font-medium">{agent.name}</div>
                  <div className="text-sm text-text-muted">{agent.templateType}</div>
                </div>
              </div>
              
              <div className="text-right">
                <div className={`font-semibold ${
                  agent.currentPnL >= 0 ? 'text-primary' : 'text-danger'
                }`}>
                  {agent.currentPnL >= 0 ? '+' : ''}${agent.currentPnL.toFixed(2)}
                </div>
                <div className="text-sm text-text-muted">
                  {((agent.currentPnL / agent.capitalAllocated) * 100).toFixed(2)}%
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Withdrawal Modal */}
      {showWithdrawModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="glass rounded-card p-6 max-w-md w-full">
            <h3 className="text-xl font-semibold mb-4">Withdraw Profits</h3>
            
            <div className="space-y-4">
              <div className="p-4 bg-surface/50 rounded-lg">
                <div className="flex justify-between mb-2">
                  <span className="text-text-muted">Available Balance</span>
                  <span className="font-medium">${availableBalance.toFixed(2)}</span>
                </div>
                <div className="flex justify-between mb-2">
                  <span className="text-text-muted">Gas Fee (Est.)</span>
                  <span className="font-medium">$0.05</span>
                </div>
                <hr className="border-border my-2" />
                <div className="flex justify-between">
                  <span className="font-medium">You'll Receive</span>
                  <span className="font-bold text-primary">${(availableBalance - 0.05).toFixed(2)}</span>
                </div>
              </div>

              <div className="p-4 bg-primary/10 border border-primary/20 rounded-lg">
                <div className="text-sm">
                  <div className="font-medium text-primary">Instant Withdrawal</div>
                  <div className="text-text-muted mt-1">
                    Funds will be transferred to your connected wallet immediately
                  </div>
                </div>
              </div>
            </div>

            <div className="flex space-x-3 mt-6">
              <button
                onClick={() => setShowWithdrawModal(false)}
                className="flex-1 py-3 border border-border hover:bg-surface-hover rounded-lg transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleWithdraw}
                className="flex-1 py-3 bg-primary hover:bg-primary-hover text-white rounded-lg transition-colors"
              >
                Withdraw
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}