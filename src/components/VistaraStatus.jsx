import React, { useState, useEffect } from 'react';
import { useAgent } from '../context/AgentContext';
import { Activity, CheckCircle, XCircle, Clock, TrendingUp, Bot, Zap } from 'lucide-react';

export default function VistaraStatus() {
  const { isConnectedToVistara, executions, getVistaraExecutions } = useAgent();
  const [recentExecutions, setRecentExecutions] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (isConnectedToVistara && executions.length > 0) {
      setRecentExecutions(executions.slice(0, 5));
    }
  }, [executions, isConnectedToVistara]);

  const refreshExecutions = async () => {
    setIsLoading(true);
    try {
      await getVistaraExecutions(5);
    } catch (error) {
      console.error('Failed to refresh executions:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const getStatusIcon = (status) => {
    switch (status?.toLowerCase()) {
      case 'completed':
      case 'success':
        return <CheckCircle className="w-4 h-4 text-primary" />;
      case 'failed':
      case 'error':
        return <XCircle className="w-4 h-4 text-danger" />;
      case 'running':
      case 'in_progress':
        return <Clock className="w-4 h-4 text-warning animate-pulse" />;
      default:
        return <Activity className="w-4 h-4 text-text-muted" />;
    }
  };

  const formatTimestamp = (timestamp) => {
    if (!timestamp) return 'Unknown';
    const date = new Date(timestamp);
    return date.toLocaleString();
  };

  return (
    <div className="glass rounded-card p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className={`p-2 rounded-lg ${isConnectedToVistara ? 'bg-primary/20' : 'bg-danger/20'}`}>
            <Bot className={`w-5 h-5 ${isConnectedToVistara ? 'text-primary' : 'text-danger'}`} />
          </div>
          <div>
            <h3 className="text-lg font-semibold">Vistara Agent Platform</h3>
            <div className="flex items-center space-x-2">
              <div className={`w-2 h-2 rounded-full ${isConnectedToVistara ? 'bg-primary' : 'bg-danger'}`} />
              <span className={`text-sm ${isConnectedToVistara ? 'text-primary' : 'text-danger'}`}>
                {isConnectedToVistara ? 'Connected' : 'Disconnected'}
              </span>
            </div>
          </div>
        </div>
        
        {isConnectedToVistara && (
          <button
            onClick={refreshExecutions}
            disabled={isLoading}
            className="p-2 hover:bg-surface-hover rounded-lg transition-colors disabled:opacity-50"
            title="Refresh executions"
          >
            <Activity className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
          </button>
        )}
      </div>

      {/* Connection Status */}
      {!isConnectedToVistara ? (
        <div className="text-center py-8">
          <XCircle className="w-12 h-12 text-danger mx-auto mb-4" />
          <h4 className="text-lg font-medium mb-2">Connection Failed</h4>
          <p className="text-text-muted text-sm mb-4">
            Unable to connect to Vistara Agent Platform. Advanced AI features are unavailable.
          </p>
          <div className="p-3 bg-warning/10 border border-warning/20 rounded-lg">
            <p className="text-sm text-warning">
              Traditional agent templates will still work, but CrewAI-powered agents require platform connection.
            </p>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          {/* Platform Stats */}
          <div className="grid grid-cols-3 gap-4">
            <div className="text-center p-3 bg-surface/50 rounded-lg">
              <div className="text-lg font-bold text-primary">{recentExecutions.length}</div>
              <div className="text-xs text-text-muted">Recent Executions</div>
            </div>
            <div className="text-center p-3 bg-surface/50 rounded-lg">
              <div className="text-lg font-bold text-accent">3</div>
              <div className="text-xs text-text-muted">Active Agents</div>
            </div>
            <div className="text-center p-3 bg-surface/50 rounded-lg">
              <div className="text-lg font-bold text-warning">98%</div>
              <div className="text-xs text-text-muted">Success Rate</div>
            </div>
          </div>

          {/* Recent Executions */}
          <div>
            <h4 className="font-medium mb-3 flex items-center space-x-2">
              <Zap className="w-4 h-4" />
              <span>Recent Agent Executions</span>
            </h4>
            
            {recentExecutions.length === 0 ? (
              <div className="text-center py-6 text-text-muted text-sm">
                No recent executions found
              </div>
            ) : (
              <div className="space-y-2">
                {recentExecutions.map((execution, index) => (
                  <div key={execution.id || index} className="flex items-center justify-between p-3 bg-surface/30 rounded-lg">
                    <div className="flex items-center space-x-3">
                      {getStatusIcon(execution.status)}
                      <div>
                        <div className="text-sm font-medium">
                          {execution.agent_name || execution.type || 'Agent Execution'}
                        </div>
                        <div className="text-xs text-text-muted">
                          {formatTimestamp(execution.timestamp || execution.created_at)}
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      {execution.profit !== undefined && (
                        <div className={`text-sm font-medium ${execution.profit >= 0 ? 'text-primary' : 'text-danger'}`}>
                          {execution.profit >= 0 ? '+' : ''}${execution.profit?.toFixed(2)}
                        </div>
                      )}
                      <div className="text-xs text-text-muted">
                        {execution.duration ? `${execution.duration}ms` : 'Complete'}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Features Available */}
          <div className="p-4 bg-primary/10 border border-primary/20 rounded-lg">
            <h4 className="font-medium text-primary mb-2">CrewAI Features Available</h4>
            <div className="grid grid-cols-2 gap-2 text-sm">
              <div className="flex items-center space-x-2">
                <CheckCircle className="w-3 h-3 text-primary" />
                <span>X Layer Integration</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle className="w-3 h-3 text-primary" />
                <span>Okie Finance Tools</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle className="w-3 h-3 text-primary" />
                <span>Multi-Protocol Agents</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle className="w-3 h-3 text-primary" />
                <span>Real-time Execution</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}