import React, { useState } from 'react';
import { useAgent } from '../context/AgentContext';
import { Play, Settings, TrendingUp, DollarSign, Zap, Target } from 'lucide-react';

export default function StrategyExecutor({ agent, onClose }) {
  const { executeVistaraStrategy } = useAgent();
  const [selectedStrategy, setSelectedStrategy] = useState('');
  const [parameters, setParameters] = useState({});
  const [isExecuting, setIsExecuting] = useState(false);
  const [executionResult, setExecutionResult] = useState(null);

  const getStrategiesForAgent = (agentType) => {
    switch (agentType) {
      case 'xlayer':
        return [
          {
            id: 'arbitrage',
            name: 'Cross-DEX Arbitrage',
            description: 'Find and execute arbitrage opportunities across X Layer DEXs',
            icon: Target,
            params: ['tokenPair', 'amount', 'slippageTolerance']
          },
          {
            id: 'scalping',
            name: 'Scalping Strategy',
            description: 'High-frequency trading on small price movements',
            icon: Zap,
            params: ['tokenPair', 'amount', 'slippageTolerance']
          },
          {
            id: 'momentum',
            name: 'Momentum Trading',
            description: 'Follow price trends and momentum signals',
            icon: TrendingUp,
            params: ['tokenPair', 'amount', 'slippageTolerance']
          }
        ];
      case 'okie':
        return [
          {
            id: 'yield_farming',
            name: 'Yield Farming',
            description: 'Optimize yield across Okie Finance pools',
            icon: DollarSign,
            params: ['poolAddress', 'depositAmount', 'duration']
          },
          {
            id: 'liquidity_provision',
            name: 'Liquidity Provision',
            description: 'Provide liquidity to high-yield pools',
            icon: Target,
            params: ['poolAddress', 'depositAmount', 'duration']
          },
          {
            id: 'auto_compound',
            name: 'Auto Compound',
            description: 'Automatically compound rewards for maximum yield',
            icon: TrendingUp,
            params: ['poolAddress', 'depositAmount', 'duration']
          }
        ];
      case 'multi':
        return [
          {
            id: 'cross_protocol_arbitrage',
            name: 'Cross-Protocol Arbitrage',
            description: 'Arbitrage between X Layer and Okie Finance',
            icon: Target,
            params: ['protocols', 'capitalAmount', 'riskLevel']
          },
          {
            id: 'yield_optimization',
            name: 'Yield Optimization',
            description: 'Optimize yields across multiple protocols',
            icon: DollarSign,
            params: ['protocols', 'capitalAmount', 'riskLevel']
          },
          {
            id: 'portfolio_rebalancing',
            name: 'Portfolio Rebalancing',
            description: 'Rebalance portfolio across protocols',
            icon: TrendingUp,
            params: ['protocols', 'capitalAmount', 'riskLevel']
          }
        ];
      default:
        return [];
    }
  };

  const strategies = getStrategiesForAgent(agent.templateType);

  const handleParameterChange = (param, value) => {
    setParameters(prev => ({ ...prev, [param]: value }));
  };

  const executeStrategy = async () => {
    if (!selectedStrategy) return;

    setIsExecuting(true);
    try {
      const result = await executeVistaraStrategy(agent.id, selectedStrategy, parameters);
      setExecutionResult(result);
    } catch (error) {
      console.error('Strategy execution failed:', error);
      setExecutionResult({ error: error.message });
    } finally {
      setIsExecuting(false);
    }
  };

  const renderParameterInput = (param) => {
    switch (param) {
      case 'tokenPair':
        return (
          <select
            value={parameters[param] || ''}
            onChange={(e) => handleParameterChange(param, e.target.value)}
            className="w-full px-3 py-2 bg-surface border border-border rounded-lg"
          >
            <option value="">Select Token Pair</option>
            <option value="USDC/WETH">USDC/WETH</option>
            <option value="USDC/WBTC">USDC/WBTC</option>
            <option value="WETH/WBTC">WETH/WBTC</option>
          </select>
        );
      case 'amount':
      case 'depositAmount':
      case 'capitalAmount':
        return (
          <input
            type="number"
            value={parameters[param] || ''}
            onChange={(e) => handleParameterChange(param, Number(e.target.value))}
            placeholder="Enter amount"
            className="w-full px-3 py-2 bg-surface border border-border rounded-lg"
          />
        );
      case 'slippageTolerance':
        return (
          <input
            type="range"
            min="0.1"
            max="5"
            step="0.1"
            value={parameters[param] || 1}
            onChange={(e) => handleParameterChange(param, Number(e.target.value))}
            className="w-full"
          />
        );
      case 'poolAddress':
        return (
          <select
            value={parameters[param] || ''}
            onChange={(e) => handleParameterChange(param, e.target.value)}
            className="w-full px-3 py-2 bg-surface border border-border rounded-lg"
          >
            <option value="">Select Pool</option>
            <option value="0x123...abc">USDC/WETH Pool (15.2% APY)</option>
            <option value="0x456...def">USDC/WBTC Pool (12.8% APY)</option>
            <option value="0x789...ghi">WETH/WBTC Pool (18.5% APY)</option>
          </select>
        );
      case 'duration':
        return (
          <select
            value={parameters[param] || ''}
            onChange={(e) => handleParameterChange(param, e.target.value)}
            className="w-full px-3 py-2 bg-surface border border-border rounded-lg"
          >
            <option value="">Select Duration</option>
            <option value="1h">1 Hour</option>
            <option value="24h">24 Hours</option>
            <option value="7d">7 Days</option>
            <option value="30d">30 Days</option>
          </select>
        );
      case 'protocols':
        return (
          <div className="space-y-2">
            {['X Layer', 'Okie Finance'].map(protocol => (
              <label key={protocol} className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  checked={(parameters[param] || []).includes(protocol)}
                  onChange={(e) => {
                    const current = parameters[param] || [];
                    const updated = e.target.checked
                      ? [...current, protocol]
                      : current.filter(p => p !== protocol);
                    handleParameterChange(param, updated);
                  }}
                  className="rounded"
                />
                <span className="text-sm">{protocol}</span>
              </label>
            ))}
          </div>
        );
      case 'riskLevel':
        return (
          <select
            value={parameters[param] || ''}
            onChange={(e) => handleParameterChange(param, e.target.value)}
            className="w-full px-3 py-2 bg-surface border border-border rounded-lg"
          >
            <option value="">Select Risk Level</option>
            <option value="low">Low Risk</option>
            <option value="medium">Medium Risk</option>
            <option value="high">High Risk</option>
          </select>
        );
      default:
        return (
          <input
            type="text"
            value={parameters[param] || ''}
            onChange={(e) => handleParameterChange(param, e.target.value)}
            placeholder={`Enter ${param}`}
            className="w-full px-3 py-2 bg-surface border border-border rounded-lg"
          />
        );
    }
  };

  if (executionResult) {
    return (
      <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
        <div className="glass rounded-card p-6 max-w-2xl w-full">
          <h2 className="text-2xl font-semibold mb-4">Strategy Execution Result</h2>
          
          {executionResult.error ? (
            <div className="p-4 bg-danger/10 border border-danger/20 rounded-lg mb-4">
              <h3 className="font-medium text-danger mb-2">Execution Failed</h3>
              <p className="text-sm text-danger">{executionResult.error}</p>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="p-4 bg-primary/10 border border-primary/20 rounded-lg">
                <h3 className="font-medium text-primary mb-2">Execution Successful</h3>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-text-muted">Strategy:</span>
                    <span className="ml-2 font-medium">{selectedStrategy}</span>
                  </div>
                  <div>
                    <span className="text-text-muted">Status:</span>
                    <span className="ml-2 font-medium text-primary">Completed</span>
                  </div>
                  {executionResult.profit && (
                    <div>
                      <span className="text-text-muted">Profit:</span>
                      <span className="ml-2 font-medium text-primary">
                        +${executionResult.profit.toFixed(2)}
                      </span>
                    </div>
                  )}
                  {executionResult.transactionHash && (
                    <div>
                      <span className="text-text-muted">Tx Hash:</span>
                      <span className="ml-2 font-mono text-xs">
                        {executionResult.transactionHash.slice(0, 10)}...
                      </span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
          
          <button
            onClick={onClose}
            className="w-full mt-4 py-3 bg-primary hover:bg-primary-hover text-white rounded-lg transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="glass rounded-card p-6 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-semibold">Execute Strategy - {agent.name}</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-surface-hover rounded-lg transition-colors"
          >
            ×
          </button>
        </div>

        <div className="space-y-6">
          {/* Strategy Selection */}
          <div>
            <h3 className="font-medium mb-3">Select Strategy</h3>
            <div className="grid gap-3">
              {strategies.map((strategy) => {
                const Icon = strategy.icon;
                return (
                  <button
                    key={strategy.id}
                    onClick={() => setSelectedStrategy(strategy.id)}
                    className={`p-4 border rounded-lg text-left transition-colors ${
                      selectedStrategy === strategy.id
                        ? 'border-primary bg-primary/10'
                        : 'border-border hover:bg-surface-hover'
                    }`}
                  >
                    <div className="flex items-start space-x-3">
                      <Icon className="w-5 h-5 mt-0.5 text-primary" />
                      <div>
                        <div className="font-medium">{strategy.name}</div>
                        <div className="text-sm text-text-muted">{strategy.description}</div>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Parameters */}
          {selectedStrategy && (
            <div>
              <h3 className="font-medium mb-3">Configure Parameters</h3>
              <div className="space-y-4">
                {strategies.find(s => s.id === selectedStrategy)?.params.map((param) => (
                  <div key={param}>
                    <label className="block text-sm font-medium mb-2 capitalize">
                      {param.replace(/([A-Z])/g, ' $1').toLowerCase()}
                      {param === 'slippageTolerance' && parameters[param] && (
                        <span className="ml-2 text-primary">({parameters[param]}%)</span>
                      )}
                    </label>
                    {renderParameterInput(param)}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Execute Button */}
          <button
            onClick={executeStrategy}
            disabled={!selectedStrategy || isExecuting}
            className="w-full py-3 bg-primary hover:bg-primary-hover disabled:opacity-50 disabled:cursor-not-allowed text-white rounded-lg transition-colors flex items-center justify-center space-x-2"
          >
            <Play className="w-4 h-4" />
            <span>{isExecuting ? 'Executing...' : 'Execute Strategy'}</span>
          </button>
        </div>
      </div>
    </div>
  );
}