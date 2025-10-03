import React, { useState, useEffect } from 'react';
import { Bot, Play, Pause, Square, Settings, TrendingUp, AlertTriangle, Users, Zap } from 'lucide-react';
import crewaiService from '../services/crewaiService';

export default function CrewAIAgents() {
  const [agents, setAgents] = useState([]);
  const [showDeployModal, setShowDeployModal] = useState(false);
  const [selectedAgent, setSelectedAgent] = useState(null);

  useEffect(() => {
    // Load existing agents
    setAgents(crewaiService.getActiveAgents());
    
    // Set up periodic refresh
    const interval = setInterval(() => {
      setAgents(crewaiService.getActiveAgents());
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const handleDeployAgent = async (config) => {
    try {
      const newAgent = await crewaiService.deployTradingAgent(config);
      setAgents(prev => [...prev, newAgent]);
      setShowDeployModal(false);
    } catch (error) {
      console.error('Failed to deploy CrewAI agent:', error);
    }
  };

  const handlePauseAgent = (agentId) => {
    crewaiService.pauseAgent(agentId);
    setAgents(prev => prev.map(agent => 
      agent.id === agentId ? { ...agent, status: 'paused' } : agent
    ));
  };

  const handleResumeAgent = (agentId) => {
    crewaiService.resumeAgent(agentId);
    setAgents(prev => prev.map(agent => 
      agent.id === agentId ? { ...agent, status: 'active' } : agent
    ));
  };

  const handleStopAgent = (agentId) => {
    crewaiService.stopAgent(agentId);
    setAgents(prev => prev.map(agent => 
      agent.id === agentId ? { ...agent, status: 'stopped' } : agent
    ));
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'active': return 'text-primary';
      case 'paused': return 'text-warning';
      case 'stopped': return 'text-danger';
      case 'initializing': return 'text-accent';
      case 'error': return 'text-danger';
      default: return 'text-text-muted';
    }
  };

  const getStatusBg = (status) => {
    switch (status) {
      case 'active': return 'bg-primary/20';
      case 'paused': return 'bg-warning/20';
      case 'stopped': return 'bg-danger/20';
      case 'initializing': return 'bg-accent/20';
      case 'error': return 'bg-danger/20';
      default: return 'bg-surface';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-semibold mb-2">CrewAI Trading Agents</h2>
          <p className="text-text-muted">
            Multi-agent systems powered by CrewAI for autonomous trading and documentation monitoring
          </p>
        </div>
        <button
          onClick={() => setShowDeployModal(true)}
          className="flex items-center space-x-2 px-4 py-2 bg-primary hover:bg-primary-hover text-white rounded-lg transition-colors"
        >
          <Bot className="w-4 h-4" />
          <span>Deploy CrewAI Agent</span>
        </button>
      </div>

      {/* Agents Grid */}
      {agents.length === 0 ? (
        <div className="text-center py-16">
          <div className="glass rounded-card p-8 max-w-md mx-auto">
            <Users className="w-16 h-16 mx-auto mb-4 text-text-muted" />
            <h3 className="text-2xl font-semibold mb-2">No CrewAI Agents Deployed</h3>
            <p className="text-text-muted mb-6">
              Deploy your first CrewAI-powered trading agent to start autonomous trading with documentation monitoring
            </p>
            <button
              onClick={() => setShowDeployModal(true)}
              className="px-6 py-3 bg-primary hover:bg-primary-hover text-white rounded-lg transition-colors"
            >
              Deploy First Agent
            </button>
          </div>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {agents.map((agent) => (
            <div key={agent.id} className="glass rounded-card p-6 hover:shadow-card-hover transition-all">
              {/* Header */}
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <div className={`p-2 rounded-lg ${getStatusBg(agent.status)}`}>
                    <Bot className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold">{agent.name}</h3>
                    <p className="text-xs text-text-muted">CrewAI Powered</p>
                  </div>
                </div>
                <div className={`px-2 py-1 rounded-full text-xs font-medium capitalize ${getStatusBg(agent.status)} ${getStatusColor(agent.status)}`}>
                  {agent.status}
                </div>
              </div>

              {/* Performance Metrics */}
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div className="text-center">
                  <div className="text-lg font-bold text-primary">
                    {agent.performance.totalTrades}
                  </div>
                  <div className="text-xs text-text-muted">Total Trades</div>
                </div>
                <div className="text-center">
                  <div className={`text-lg font-bold ${agent.performance.totalProfit >= 0 ? 'text-primary' : 'text-danger'}`}>
                    ${agent.performance.totalProfit.toFixed(2)}
                  </div>
                  <div className="text-xs text-text-muted">Total Profit</div>
                </div>
              </div>

              {/* Crew Information */}
              <div className="mb-4">
                <h4 className="text-sm font-medium mb-2">Active Crew</h4>
                <div className="space-y-1">
                  {agent.crew?.agents?.slice(0, 2).map((crewAgent, index) => (
                    <div key={index} className="flex items-center space-x-2 text-xs">
                      <div className="w-2 h-2 bg-primary rounded-full"></div>
                      <span className="text-text-muted">{crewAgent.role}</span>
                    </div>
                  ))}
                  {agent.crew?.agents?.length > 2 && (
                    <div className="text-xs text-text-muted">
                      +{agent.crew.agents.length - 2} more agents
                    </div>
                  )}
                </div>
              </div>

              {/* Success Rate */}
              {agent.performance.totalTrades > 0 && (
                <div className="mb-4">
                  <div className="flex items-center justify-between text-sm mb-1">
                    <span className="text-text-muted">Success Rate</span>
                    <span className="font-medium">
                      {Math.round((agent.performance.successfulTrades / agent.performance.totalTrades) * 100)}%
                    </span>
                  </div>
                  <div className="w-full bg-surface rounded-full h-2">
                    <div 
                      className="bg-primary h-2 rounded-full transition-all"
                      style={{ 
                        width: `${(agent.performance.successfulTrades / agent.performance.totalTrades) * 100}%` 
                      }}
                    ></div>
                  </div>
                </div>
              )}

              {/* Controls */}
              <div className="flex items-center space-x-2">
                {agent.status === 'active' ? (
                  <button
                    onClick={() => handlePauseAgent(agent.id)}
                    className="flex-1 flex items-center justify-center space-x-1 px-3 py-2 bg-warning/20 text-warning rounded-lg hover:bg-warning/30 transition-colors"
                  >
                    <Pause className="w-3 h-3" />
                    <span className="text-xs">Pause</span>
                  </button>
                ) : agent.status === 'paused' ? (
                  <button
                    onClick={() => handleResumeAgent(agent.id)}
                    className="flex-1 flex items-center justify-center space-x-1 px-3 py-2 bg-primary/20 text-primary rounded-lg hover:bg-primary/30 transition-colors"
                  >
                    <Play className="w-3 h-3" />
                    <span className="text-xs">Resume</span>
                  </button>
                ) : null}
                
                <button
                  onClick={() => handleStopAgent(agent.id)}
                  className="flex-1 flex items-center justify-center space-x-1 px-3 py-2 bg-danger/20 text-danger rounded-lg hover:bg-danger/30 transition-colors"
                >
                  <Square className="w-3 h-3" />
                  <span className="text-xs">Stop</span>
                </button>
                
                <button
                  onClick={() => setSelectedAgent(agent)}
                  className="px-3 py-2 bg-surface hover:bg-surface-hover rounded-lg transition-colors"
                >
                  <Settings className="w-3 h-3" />
                </button>
              </div>

              {/* Last Activity */}
              <div className="mt-3 pt-3 border-t border-border">
                <div className="text-xs text-text-muted">
                  Last activity: {new Date(agent.lastActivity).toLocaleTimeString()}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Deploy Modal */}
      {showDeployModal && (
        <DeployCrewAIModal
          onClose={() => setShowDeployModal(false)}
          onDeploy={handleDeployAgent}
        />
      )}

      {/* Agent Details Modal */}
      {selectedAgent && (
        <AgentDetailsModal
          agent={selectedAgent}
          onClose={() => setSelectedAgent(null)}
        />
      )}
    </div>
  );
}

// Deploy CrewAI Modal Component
function DeployCrewAIModal({ onClose, onDeploy }) {
  const [config, setConfig] = useState({
    name: 'CrewAI Trading Agent',
    strategy: 'balanced',
    capital: 1000,
    riskLevel: 'medium',
    executionInterval: 30000,
    enableDocMonitoring: true,
    maxSlippage: 5,
    gasLimit: 1000000
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    onDeploy(config);
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="glass rounded-card p-6 max-w-md w-full">
        <h2 className="text-xl font-semibold mb-4">Deploy CrewAI Agent</h2>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Agent Name</label>
            <input
              type="text"
              value={config.name}
              onChange={(e) => setConfig(prev => ({ ...prev, name: e.target.value }))}
              className="w-full px-3 py-2 bg-surface border border-border rounded-lg focus:outline-none focus:border-primary"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Trading Strategy</label>
            <select
              value={config.strategy}
              onChange={(e) => setConfig(prev => ({ ...prev, strategy: e.target.value }))}
              className="w-full px-3 py-2 bg-surface border border-border rounded-lg focus:outline-none focus:border-primary"
            >
              <option value="conservative">Conservative</option>
              <option value="balanced">Balanced</option>
              <option value="aggressive">Aggressive</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Initial Capital ($)</label>
            <input
              type="number"
              value={config.capital}
              onChange={(e) => setConfig(prev => ({ ...prev, capital: Number(e.target.value) }))}
              min="100"
              max="100000"
              className="w-full px-3 py-2 bg-surface border border-border rounded-lg focus:outline-none focus:border-primary"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Risk Level</label>
            <select
              value={config.riskLevel}
              onChange={(e) => setConfig(prev => ({ ...prev, riskLevel: e.target.value }))}
              className="w-full px-3 py-2 bg-surface border border-border rounded-lg focus:outline-none focus:border-primary"
            >
              <option value="low">Low Risk</option>
              <option value="medium">Medium Risk</option>
              <option value="high">High Risk</option>
            </select>
          </div>

          <div className="flex items-center space-x-2">
            <input
              type="checkbox"
              id="docMonitoring"
              checked={config.enableDocMonitoring}
              onChange={(e) => setConfig(prev => ({ ...prev, enableDocMonitoring: e.target.checked }))}
              className="rounded"
            />
            <label htmlFor="docMonitoring" className="text-sm">
              Enable Documentation Monitoring
            </label>
          </div>

          <div className="flex space-x-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2 bg-surface hover:bg-surface-hover rounded-lg transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 px-4 py-2 bg-primary hover:bg-primary-hover text-white rounded-lg transition-colors"
            >
              Deploy Agent
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

// Agent Details Modal Component
function AgentDetailsModal({ agent, onClose }) {
  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="glass rounded-card p-6 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold">{agent.name} Details</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-surface-hover rounded-lg transition-colors"
          >
            ×
          </button>
        </div>

        <div className="space-y-6">
          {/* Crew Members */}
          <div>
            <h3 className="font-medium mb-3">Crew Members</h3>
            <div className="space-y-2">
              {agent.crew?.agents?.map((crewAgent, index) => (
                <div key={index} className="p-3 bg-surface/50 rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-medium">{crewAgent.role}</h4>
                    <span className="text-xs text-text-muted">
                      {crewAgent.tools?.length || 0} tools
                    </span>
                  </div>
                  <p className="text-sm text-text-muted mb-2">{crewAgent.goal}</p>
                  <div className="flex flex-wrap gap-1">
                    {crewAgent.tools?.map((tool, toolIndex) => (
                      <span key={toolIndex} className="px-2 py-1 bg-primary/20 text-primary text-xs rounded">
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Performance Metrics */}
          <div>
            <h3 className="font-medium mb-3">Performance Metrics</h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="p-3 bg-surface/50 rounded-lg">
                <div className="text-lg font-bold">{agent.performance.totalTrades}</div>
                <div className="text-sm text-text-muted">Total Trades</div>
              </div>
              <div className="p-3 bg-surface/50 rounded-lg">
                <div className="text-lg font-bold">{agent.performance.successfulTrades}</div>
                <div className="text-sm text-text-muted">Successful Trades</div>
              </div>
              <div className="p-3 bg-surface/50 rounded-lg">
                <div className={`text-lg font-bold ${agent.performance.totalProfit >= 0 ? 'text-primary' : 'text-danger'}`}>
                  ${agent.performance.totalProfit.toFixed(2)}
                </div>
                <div className="text-sm text-text-muted">Total Profit</div>
              </div>
              <div className="p-3 bg-surface/50 rounded-lg">
                <div className="text-lg font-bold">{agent.performance.avgExecutionTime.toFixed(0)}ms</div>
                <div className="text-sm text-text-muted">Avg Execution Time</div>
              </div>
            </div>
          </div>

          {/* Configuration */}
          <div>
            <h3 className="font-medium mb-3">Configuration</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-text-muted">Strategy:</span>
                <span className="capitalize">{agent.config?.strategy || 'N/A'}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-text-muted">Risk Level:</span>
                <span className="capitalize">{agent.config?.riskLevel || 'N/A'}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-text-muted">Capital:</span>
                <span>${agent.config?.capital || 'N/A'}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-text-muted">Doc Monitoring:</span>
                <span>{agent.config?.enableDocMonitoring ? 'Enabled' : 'Disabled'}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}