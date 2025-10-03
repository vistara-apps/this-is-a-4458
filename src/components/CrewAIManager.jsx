import React, { useState, useEffect } from 'react';
import { Bot, Zap, TrendingUp, Shield, Play, Pause, Square, Settings, Activity } from 'lucide-react';
import vistaraAPI from '../services/vistaraAPI';
import { useAgent } from '../context/AgentContext';

export default function CrewAIManager() {
  const [availableAgents, setAvailableAgents] = useState([]);
  const [availableTools, setAvailableTools] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedAgent, setSelectedAgent] = useState(null);
  const [agentSessions, setAgentSessions] = useState({});
  const [executionLogs, setExecutionLogs] = useState([]);
  const { deployAgent } = useAgent();

  useEffect(() => {
    loadAvailableResources();
  }, []);

  const loadAvailableResources = async () => {
    try {
      setLoading(true);
      const [agentsResponse, toolsResponse] = await Promise.all([
        vistaraAPI.getAgents(),
        vistaraAPI.getTools()
      ]);
      
      setAvailableAgents(agentsResponse.agents || []);
      setAvailableTools(toolsResponse.tools || []);
    } catch (error) {
      console.error('Failed to load resources:', error);
    } finally {
      setLoading(false);
    }
  };

  const createAgentSession = async (agent) => {
    try {
      const session = await vistaraAPI.createChatSession(agent.id, `${agent.name} Session`);
      setAgentSessions(prev => ({
        ...prev,
        [agent.id]: session
      }));
      setSelectedAgent(agent);
      
      addExecutionLog(`Created session for ${agent.name}`, 'success');
    } catch (error) {
      addExecutionLog(`Failed to create session for ${agent.name}: ${error.message}`, 'error');
    }
  };

  const executeAgentTask = async (agentId, query, task = null) => {
    try {
      addExecutionLog(`Executing task for agent ${agentId}...`, 'info');
      
      const result = await vistaraAPI.callAgent(agentId, query, task);
      
      addExecutionLog(`Task completed successfully: ${JSON.stringify(result).substring(0, 100)}...`, 'success');
      return result;
    } catch (error) {
      addExecutionLog(`Task execution failed: ${error.message}`, 'error');
      throw error;
    }
  };

  const deployTradingAgent = async (strategy, capital, riskLevel) => {
    try {
      addExecutionLog(`Deploying ${strategy} trading agent with $${capital} capital...`, 'info');
      
      // Create a CrewAI workflow for trading
      const workflow = await vistaraAPI.createTradingAgent(
        `${strategy} Trading Agent`,
        `Automated ${strategy} trading agent with risk management`,
        strategy,
        { maxSlippage: riskLevel * 2, maxCapitalRisk: riskLevel * 0.1 }
      );
      
      // Deploy the agent in our local context
      const localAgent = deployAgent({
        type: 'crewai',
        name: `${strategy} Trading Agent`,
        backtestWinRate: 75,
        avgProfitPerTrade: 2.5,
        riskScore: riskLevel,
        features: [
          'CrewAI Multi-Agent System',
          'Real-time Market Analysis',
          'Risk Management',
          'Automated Execution'
        ]
      }, capital, { maxSlippage: riskLevel * 2 });
      
      addExecutionLog(`Successfully deployed ${strategy} trading agent`, 'success');
      return { workflow, localAgent };
    } catch (error) {
      addExecutionLog(`Failed to deploy trading agent: ${error.message}`, 'error');
      throw error;
    }
  };

  const addExecutionLog = (message, type) => {
    const log = {
      id: Date.now(),
      timestamp: new Date(),
      message,
      type
    };
    setExecutionLogs(prev => [log, ...prev.slice(0, 49)]); // Keep last 50 logs
  };

  const getLogColor = (type) => {
    switch (type) {
      case 'success': return 'text-primary';
      case 'error': return 'text-danger';
      case 'warning': return 'text-warning';
      default: return 'text-text-muted';
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-16">
        <div className="flex items-center space-x-3">
          <Activity className="w-6 h-6 animate-spin text-primary" />
          <span>Loading CrewAI agents...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">CrewAI Agent Manager</h1>
          <p className="text-text-muted">Manage and deploy AI agents from Vistara's CrewAI framework</p>
        </div>
        <div className="flex items-center space-x-4">
          <div className="px-3 py-2 bg-primary/20 rounded-lg">
            <span className="text-sm text-primary font-medium">
              {availableAgents.length} Agents Available
            </span>
          </div>
          <div className="px-3 py-2 bg-accent/20 rounded-lg">
            <span className="text-sm text-accent font-medium">
              {availableTools.length} Tools Available
            </span>
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Available Agents */}
        <div className="lg:col-span-2 space-y-6">
          <h2 className="text-xl font-semibold">Available Agents</h2>
          
          {/* Quick Deploy Trading Agents */}
          <div className="glass rounded-card p-6">
            <h3 className="font-medium mb-4 flex items-center space-x-2">
              <Zap className="w-5 h-5 text-primary" />
              <span>Quick Deploy Trading Agents</span>
            </h3>
            
            <div className="grid md:grid-cols-2 gap-4">
              {['Scalping', 'Arbitrage', 'DCA', 'Grid Trading'].map((strategy) => (
                <button
                  key={strategy}
                  onClick={() => deployTradingAgent(strategy, 100, 50)}
                  className="p-4 bg-surface hover:bg-surface-hover rounded-lg transition-colors text-left"
                >
                  <div className="flex items-center space-x-3">
                    <TrendingUp className="w-5 h-5 text-primary" />
                    <div>
                      <div className="font-medium">{strategy} Agent</div>
                      <div className="text-sm text-text-muted">Deploy with CrewAI</div>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Available Agents List */}
          <div className="space-y-3 max-h-96 overflow-y-auto">
            {availableAgents.slice(0, 20).map((agent) => (
              <div key={agent.id} className="glass rounded-lg p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="p-2 bg-primary/20 rounded-lg">
                      <Bot className="w-4 h-4 text-primary" />
                    </div>
                    <div>
                      <div className="font-medium">{agent.name}</div>
                      <div className="text-sm text-text-muted line-clamp-1">
                        {agent.description}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => createAgentSession(agent)}
                      className="px-3 py-1 bg-primary hover:bg-primary-hover text-white text-sm rounded-md transition-colors"
                    >
                      Deploy
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Execution Logs */}
        <div className="space-y-6">
          <h2 className="text-xl font-semibold">Execution Logs</h2>
          
          <div className="glass rounded-card p-4">
            <div className="space-y-3 max-h-80 overflow-y-auto">
              {executionLogs.length === 0 ? (
                <div className="text-center py-8 text-text-muted">
                  <Activity className="w-8 h-8 mx-auto mb-2 opacity-50" />
                  <p>No execution logs yet</p>
                </div>
              ) : (
                executionLogs.map((log) => (
                  <div key={log.id} className="text-sm">
                    <div className="flex items-start space-x-2">
                      <div className="text-xs text-text-muted mt-0.5 min-w-16">
                        {log.timestamp.toLocaleTimeString()}
                      </div>
                      <div className={`${getLogColor(log.type)} flex-1`}>
                        {log.message}
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Agent Tools */}
          <div className="glass rounded-card p-4">
            <h3 className="font-medium mb-3">Available Tools</h3>
            <div className="space-y-2 max-h-40 overflow-y-auto">
              {availableTools.slice(0, 10).map((tool) => (
                <div key={tool.id} className="text-sm">
                  <div className="font-medium text-primary">{tool.name}</div>
                  <div className="text-text-muted text-xs line-clamp-2">
                    {tool.description}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Selected Agent Details */}
      {selectedAgent && (
        <div className="glass rounded-card p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xl font-semibold">{selectedAgent.name}</h3>
            <button
              onClick={() => setSelectedAgent(null)}
              className="p-2 hover:bg-surface-hover rounded-lg transition-colors"
            >
              ×
            </button>
          </div>
          
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-medium mb-2">Description</h4>
              <p className="text-text-muted text-sm">{selectedAgent.description}</p>
            </div>
            
            <div>
              <h4 className="font-medium mb-2">Actions</h4>
              <div className="space-y-2">
                <button
                  onClick={() => executeAgentTask(selectedAgent.id, "Analyze current market conditions")}
                  className="w-full px-4 py-2 bg-primary hover:bg-primary-hover text-white rounded-lg transition-colors"
                >
                  Analyze Market
                </button>
                <button
                  onClick={() => executeAgentTask(selectedAgent.id, "Generate trading signals", "signal_generation")}
                  className="w-full px-4 py-2 bg-accent hover:bg-accent-hover text-white rounded-lg transition-colors"
                >
                  Generate Signals
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}