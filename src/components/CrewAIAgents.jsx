import React, { useState, useEffect } from 'react';
import { 
  Bot, Users, Play, Pause, Square, Settings, 
  FileText, TrendingUp, Shield, Zap, 
  CheckCircle, Clock, AlertTriangle, RefreshCw 
} from 'lucide-react';
import crewAIService from '../services/crewAIService';
import documentationService from '../services/documentationService';

export default function CrewAIAgents() {
  const [crews, setCrews] = useState([]);
  const [selectedCrew, setSelectedCrew] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [docsStatus, setDocsStatus] = useState(null);

  useEffect(() => {
    initializeCrewAI();
  }, []);

  const initializeCrewAI = async () => {
    try {
      setIsLoading(true);
      const initialized = await crewAIService.initialize();
      
      if (initialized) {
        setDocsStatus({
          xLayer: !!documentationService.xLayerDocs,
          okieFinance: !!documentationService.okieFinanceDocs,
          lastUpdated: documentationService.lastUpdated
        });
        
        // Load existing crews
        const existingCrews = crewAIService.getAllCrews();
        setCrews(existingCrews);
      }
    } catch (error) {
      console.error('Failed to initialize CrewAI:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const createNewCrew = async (config) => {
    try {
      const crew = await crewAIService.createTradingCrew(config);
      setCrews(prev => [...prev, crew]);
      setShowCreateModal(false);
      
      // Auto-execute the crew
      await executeCrew(crew.id);
    } catch (error) {
      console.error('Failed to create crew:', error);
    }
  };

  const executeCrew = async (crewId) => {
    try {
      await crewAIService.executeCrew(crewId);
      // Refresh crews list
      const updatedCrews = crewAIService.getAllCrews();
      setCrews(updatedCrews);
    } catch (error) {
      console.error('Failed to execute crew:', error);
    }
  };

  const stopCrew = (crewId) => {
    crewAIService.stopCrew(crewId);
    const updatedCrews = crewAIService.getAllCrews();
    setCrews(updatedCrews);
  };

  const refreshDocs = async () => {
    try {
      await documentationService.initialize();
      setDocsStatus({
        xLayer: !!documentationService.xLayerDocs,
        okieFinance: !!documentationService.okieFinanceDocs,
        lastUpdated: documentationService.lastUpdated
      });
    } catch (error) {
      console.error('Failed to refresh docs:', error);
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'running': return <Play className="w-4 h-4 text-primary" />;
      case 'completed': return <CheckCircle className="w-4 h-4 text-primary" />;
      case 'stopped': return <Square className="w-4 h-4 text-warning" />;
      case 'error': return <AlertTriangle className="w-4 h-4 text-danger" />;
      default: return <Clock className="w-4 h-4 text-text-muted" />;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'running': return 'text-primary bg-primary/20';
      case 'completed': return 'text-primary bg-primary/20';
      case 'stopped': return 'text-warning bg-warning/20';
      case 'error': return 'text-danger bg-danger/20';
      default: return 'text-text-muted bg-surface';
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-16">
        <div className="text-center">
          <RefreshCw className="w-8 h-8 animate-spin mx-auto mb-4 text-primary" />
          <p className="text-text-muted">Initializing CrewAI Framework...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold mb-2">CrewAI Trading Agents</h1>
          <p className="text-text-muted">
            Multi-agent crews that analyze docs, design strategies, and execute trades
          </p>
        </div>
        <button
          onClick={() => setShowCreateModal(true)}
          className="flex items-center space-x-2 px-4 py-2 bg-primary hover:bg-primary-hover text-white rounded-lg transition-colors"
        >
          <Users className="w-4 h-4" />
          <span>Create Crew</span>
        </button>
      </div>

      {/* Documentation Status */}
      <div className="glass rounded-card p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold flex items-center space-x-2">
            <FileText className="w-5 h-5" />
            <span>Documentation Status</span>
          </h2>
          <button
            onClick={refreshDocs}
            className="flex items-center space-x-2 px-3 py-2 bg-surface hover:bg-surface-hover rounded-lg transition-colors"
          >
            <RefreshCw className="w-4 h-4" />
            <span>Refresh</span>
          </button>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          <div className="flex items-center space-x-3 p-4 bg-surface/50 rounded-lg">
            <div className={`w-3 h-3 rounded-full ${docsStatus?.xLayer ? 'bg-primary' : 'bg-danger'}`} />
            <div>
              <div className="font-medium">X Layer Documentation</div>
              <div className="text-sm text-text-muted">
                {docsStatus?.xLayer ? 'Connected' : 'Failed to load'}
              </div>
            </div>
          </div>

          <div className="flex items-center space-x-3 p-4 bg-surface/50 rounded-lg">
            <div className={`w-3 h-3 rounded-full ${docsStatus?.okieFinance ? 'bg-primary' : 'bg-danger'}`} />
            <div>
              <div className="font-medium">Okie Finance Documentation</div>
              <div className="text-sm text-text-muted">
                {docsStatus?.okieFinance ? 'Connected' : 'Failed to load'}
              </div>
            </div>
          </div>
        </div>

        {docsStatus?.lastUpdated && (
          <div className="mt-4 text-sm text-text-muted">
            Last updated: {docsStatus.lastUpdated.toLocaleString()}
          </div>
        )}
      </div>

      {/* Crews List */}
      {crews.length === 0 ? (
        <div className="text-center py-16">
          <div className="glass rounded-card p-8 max-w-md mx-auto">
            <Users className="w-16 h-16 mx-auto mb-4 text-text-muted" />
            <h2 className="text-2xl font-semibold mb-2">No Crews Created</h2>
            <p className="text-text-muted mb-6">
              Create your first AI crew to start automated trading with documentation integration
            </p>
            <button
              onClick={() => setShowCreateModal(true)}
              className="px-6 py-3 bg-primary hover:bg-primary-hover text-white rounded-lg transition-colors"
            >
              Create First Crew
            </button>
          </div>
        </div>
      ) : (
        <div className="grid gap-6">
          {crews.map((crew) => (
            <div key={crew.id} className="glass rounded-card p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-4">
                  <div className="p-2 bg-primary/20 rounded-lg">
                    <Users className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold">{crew.name}</h3>
                    <div className="flex items-center space-x-2 mt-1">
                      {getStatusIcon(crew.status)}
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(crew.status)}`}>
                        {crew.status.toUpperCase()}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center space-x-2">
                  {crew.status === 'idle' && (
                    <button
                      onClick={() => executeCrew(crew.id)}
                      className="p-2 bg-primary hover:bg-primary-hover text-white rounded-lg transition-colors"
                    >
                      <Play className="w-4 h-4" />
                    </button>
                  )}
                  {crew.status === 'running' && (
                    <button
                      onClick={() => stopCrew(crew.id)}
                      className="p-2 bg-warning hover:bg-warning/80 text-white rounded-lg transition-colors"
                    >
                      <Square className="w-4 h-4" />
                    </button>
                  )}
                  <button
                    onClick={() => setSelectedCrew(selectedCrew?.id === crew.id ? null : crew)}
                    className="p-2 bg-surface hover:bg-surface-hover rounded-lg transition-colors"
                  >
                    <Settings className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Agents Summary */}
              <div className="grid md:grid-cols-4 gap-4 mb-4">
                {crew.agents.map((agent, index) => (
                  <div key={index} className="flex items-center space-x-2 p-3 bg-surface/50 rounded-lg">
                    <Bot className="w-4 h-4 text-accent" />
                    <div>
                      <div className="text-sm font-medium">{agent.role}</div>
                      <div className="text-xs text-text-muted">{agent.status}</div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Tasks Progress */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">Tasks Progress</span>
                  <span className="text-sm text-text-muted">
                    {crew.tasks.filter(t => t.status === 'completed').length}/{crew.tasks.length}
                  </span>
                </div>
                <div className="w-full bg-surface rounded-full h-2">
                  <div 
                    className="bg-primary h-2 rounded-full transition-all"
                    style={{ 
                      width: `${(crew.tasks.filter(t => t.status === 'completed').length / crew.tasks.length) * 100}%` 
                    }}
                  />
                </div>
              </div>

              {/* Expanded Details */}
              {selectedCrew?.id === crew.id && (
                <div className="mt-6 pt-6 border-t border-border">
                  <div className="grid md:grid-cols-2 gap-6">
                    {/* Tasks Detail */}
                    <div>
                      <h4 className="font-medium mb-3">Tasks</h4>
                      <div className="space-y-2">
                        {crew.tasks.map((task, index) => (
                          <div key={index} className="flex items-center space-x-3 p-3 bg-surface/30 rounded-lg">
                            {getStatusIcon(task.status)}
                            <div className="flex-1">
                              <div className="text-sm font-medium">{task.description}</div>
                              <div className="text-xs text-text-muted">
                                Agent: {task.assignedAgent.replace('_', ' ')}
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Configuration */}
                    <div>
                      <h4 className="font-medium mb-3">Configuration</h4>
                      <div className="space-y-3">
                        <div className="flex justify-between">
                          <span className="text-sm text-text-muted">Strategy Type:</span>
                          <span className="text-sm font-medium">{crew.config.strategyType}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-sm text-text-muted">Created:</span>
                          <span className="text-sm font-medium">
                            {crew.createdAt.toLocaleString()}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-sm text-text-muted">Agents:</span>
                          <span className="text-sm font-medium">{crew.agents.length}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Create Crew Modal */}
      {showCreateModal && (
        <CreateCrewModal
          onClose={() => setShowCreateModal(false)}
          onCreate={createNewCrew}
        />
      )}
    </div>
  );
}

// Create Crew Modal Component
function CreateCrewModal({ onClose, onCreate }) {
  const [config, setConfig] = useState({
    name: '',
    strategyType: 'arbitrage',
    description: ''
  });

  const strategyTypes = [
    { id: 'arbitrage', name: 'Arbitrage', icon: Target, description: 'Cross-DEX price differences' },
    { id: 'scalping', name: 'Scalping', icon: Zap, description: 'High-frequency micro-trades' },
    { id: 'memecoin', name: 'Memecoin', icon: TrendingUp, description: 'Early token detection' },
    { id: 'yield_farming', name: 'Yield Farming', icon: Shield, description: 'Liquidity provision rewards' }
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (config.name && config.strategyType) {
      onCreate(config);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="glass rounded-card p-6 max-w-md w-full">
        <h2 className="text-2xl font-semibold mb-6">Create New Crew</h2>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">Crew Name</label>
            <input
              type="text"
              value={config.name}
              onChange={(e) => setConfig(prev => ({ ...prev, name: e.target.value }))}
              className="w-full px-3 py-2 bg-surface border border-border rounded-lg focus:outline-none focus:border-primary"
              placeholder="Enter crew name"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Strategy Type</label>
            <div className="grid grid-cols-2 gap-2">
              {strategyTypes.map((strategy) => {
                const Icon = strategy.icon;
                return (
                  <button
                    key={strategy.id}
                    type="button"
                    onClick={() => setConfig(prev => ({ ...prev, strategyType: strategy.id }))}
                    className={`p-3 rounded-lg border transition-colors ${
                      config.strategyType === strategy.id
                        ? 'border-primary bg-primary/20'
                        : 'border-border bg-surface hover:bg-surface-hover'
                    }`}
                  >
                    <Icon className="w-5 h-5 mx-auto mb-1" />
                    <div className="text-sm font-medium">{strategy.name}</div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex space-x-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-2 px-4 bg-surface hover:bg-surface-hover rounded-lg transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 py-2 px-4 bg-primary hover:bg-primary-hover text-white rounded-lg transition-colors"
            >
              Create Crew
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}