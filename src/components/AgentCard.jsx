import React, { useState } from 'react';
import { Play, Pause, Square, AlertTriangle, TrendingUp, TrendingDown, Zap, Bot } from 'lucide-react';
import StrategyExecutor from './StrategyExecutor';

export default function AgentCard({ agent, onPause, onResume, onStop, onSelect }) {
  const [showStrategyExecutor, setShowStrategyExecutor] = useState(false);
  const isRisky = agent.currentPnL < -10 || Math.random() > 0.8; // Simulate risk detection
  
  const getStatusIcon = () => {
    switch (agent.status) {
      case 'active': return <Play className="w-4 h-4" />;
      case 'paused': return <Pause className="w-4 h-4" />;
      case 'stopped': return <Square className="w-4 h-4" />;
      default: return null;
    }
  };

  const getStatusColor = () => {
    switch (agent.status) {
      case 'active': return 'text-primary';
      case 'paused': return 'text-warning';
      case 'stopped': return 'text-danger';
      default: return 'text-text-muted';
    }
  };

  const getStatusBg = () => {
    switch (agent.status) {
      case 'active': return 'bg-primary/20';
      case 'paused': return 'bg-warning/20';
      case 'stopped': return 'bg-danger/20';
      default: return 'bg-surface';
    }
  };

  return (
    <div className={`glass rounded-card p-6 hover:shadow-card-hover transition-all ${isRisky ? 'ring-2 ring-danger/50' : ''}`}>
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className={`p-2 rounded-lg ${getStatusBg()}`}>
            {getStatusIcon()}
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h3 className="text-lg font-semibold">{agent.name}</h3>
              {agent.vistaraAgent && (
                <Bot className="w-4 h-4 text-primary" title="Vistara AI Agent" />
              )}
            </div>
            <div className="flex items-center space-x-2">
              <span className={`text-sm font-medium ${getStatusColor()}`}>
                {agent.status.charAt(0).toUpperCase() + agent.status.slice(1)}
              </span>
              {isRisky && (
                <AlertTriangle className="w-4 h-4 text-danger" />
              )}
            </div>
          </div>
        </div>

        <div className="text-right">
          <div className={`text-xl font-bold ${agent.currentPnL >= 0 ? 'text-primary' : 'text-danger'}`}>
            {agent.currentPnL >= 0 ? '+' : ''}${agent.currentPnL.toFixed(2)}
          </div>
          <div className="text-sm text-text-muted">P&L</div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-4 gap-4 mb-6">
        <div className="text-center">
          <div className="text-lg font-semibold">${agent.capitalAllocated}</div>
          <div className="text-xs text-text-muted">Capital</div>
        </div>
        <div className="text-center">
          <div className="text-lg font-semibold">{agent.trades.length}</div>
          <div className="text-xs text-text-muted">Trades</div>
        </div>
        <div className="text-center">
          <div className="text-lg font-semibold">{agent.winRate}%</div>
          <div className="text-xs text-text-muted">Win Rate</div>
        </div>
        <div className="text-center">
          <div className="text-lg font-semibold">{agent.riskScore}</div>
          <div className="text-xs text-text-muted">Risk</div>
        </div>
      </div>

      {/* Performance Indicator */}
      <div className="mb-4">
        <div className="flex items-center justify-between text-sm mb-2">
          <span className="text-text-muted">Performance</span>
          <span className={agent.currentPnL >= 0 ? 'text-primary' : 'text-danger'}>
            {((agent.currentPnL / agent.capitalAllocated) * 100).toFixed(2)}%
          </span>
        </div>
        <div className="w-full bg-surface rounded-full h-2">
          <div 
            className={`h-2 rounded-full transition-all ${
              agent.currentPnL >= 0 ? 'bg-primary' : 'bg-danger'
            }`}
            style={{ 
              width: `${Math.min(Math.abs((agent.currentPnL / agent.capitalAllocated) * 100), 100)}%` 
            }}
          />
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex space-x-2">
        {agent.status === 'active' && (
          <>
            {agent.vistaraAgent && (
              <button
                onClick={() => setShowStrategyExecutor(true)}
                className="flex-1 py-2 px-3 bg-primary hover:bg-primary-hover text-white rounded-lg transition-colors text-sm flex items-center justify-center space-x-1"
              >
                <Zap className="w-3 h-3" />
                <span>Execute</span>
              </button>
            )}
            <button
              onClick={onPause}
              className="py-2 px-3 bg-warning/20 text-warning hover:bg-warning/30 rounded-lg transition-colors text-sm"
            >
              Pause
            </button>
            <button
              onClick={onStop}
              className="px-3 py-2 bg-danger/20 text-danger hover:bg-danger/30 rounded-lg transition-colors animate-pulse-danger"
            >
              Kill
            </button>
          </>
        )}
        
        {agent.status === 'paused' && (
          <>
            <button
              onClick={onResume}
              className="flex-1 py-2 px-3 bg-primary hover:bg-primary-hover text-white rounded-lg transition-colors text-sm"
            >
              Resume
            </button>
            <button
              onClick={onStop}
              className="px-3 py-2 bg-danger/20 text-danger hover:bg-danger/30 rounded-lg transition-colors"
            >
              Stop
            </button>
          </>
        )}

        <button
          onClick={onSelect}
          className="px-3 py-2 border border-border hover:bg-surface-hover rounded-lg transition-colors text-sm"
        >
          Details
        </button>
      </div>

      {/* Strategy Executor Modal */}
      {showStrategyExecutor && (
        <StrategyExecutor
          agent={agent}
          onClose={() => setShowStrategyExecutor(false)}
        />
      )}
    </div>
  );
}