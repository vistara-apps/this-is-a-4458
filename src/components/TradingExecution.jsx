import React, { useState, useEffect } from 'react';
import { TrendingUp, DollarSign, Zap, Shield, AlertTriangle, CheckCircle, Clock, ExternalLink } from 'lucide-react';
import vistaraAPI from '../services/vistaraAPI';
import { useAgent } from '../context/AgentContext';

export default function TradingExecution() {
  const [activeOrders, setActiveOrders] = useState([]);
  const [marketData, setMarketData] = useState({});
  const [tradingPairs, setTradingPairs] = useState(['BTC', 'ETH', 'SOL', 'AVAX']);
  const [selectedPair, setSelectedPair] = useState('BTC');
  const [orderForm, setOrderForm] = useState({
    side: 'buy',
    size: '',
    price: '',
    orderType: 'limit'
  });
  const [isExecuting, setIsExecuting] = useState(false);
  const [executionHistory, setExecutionHistory] = useState([]);
  const [walletAddress, setWalletAddress] = useState('');
  
  const { agents } = useAgent();

  useEffect(() => {
    loadMarketData();
    const interval = setInterval(loadMarketData, 10000); // Update every 10 seconds
    return () => clearInterval(interval);
  }, [selectedPair]);

  const loadMarketData = async () => {
    try {
      const data = await vistaraAPI.callTool('7f010f63-fef3-5f88-b567-fd905f6a0d34', {
        symbol: selectedPair,
        include_orderbook: true
      });
      
      setMarketData(prev => ({
        ...prev,
        [selectedPair]: data
      }));
    } catch (error) {
      console.error('Failed to load market data:', error);
    }
  };

  const executeOrder = async () => {
    if (!walletAddress) {
      alert('Please connect your wallet first');
      return;
    }

    if (!orderForm.size || (!orderForm.price && orderForm.orderType === 'limit')) {
      alert('Please fill in all required fields');
      return;
    }

    setIsExecuting(true);
    
    try {
      // First, get market analysis
      const analysis = await vistaraAPI.getMarketAnalysis(selectedPair);
      
      // Execute the trade
      const tradeResult = await vistaraAPI.executeTrade(
        selectedPair,
        orderForm.side,
        parseFloat(orderForm.size),
        orderForm.orderType === 'market' ? null : parseFloat(orderForm.price),
        walletAddress,
        5 // 0.05% builder fee
      );

      const execution = {
        id: Date.now(),
        timestamp: new Date(),
        pair: selectedPair,
        side: orderForm.side,
        size: parseFloat(orderForm.size),
        price: orderForm.orderType === 'market' ? 'Market' : parseFloat(orderForm.price),
        status: 'completed',
        analysis: analysis,
        result: tradeResult
      };

      setExecutionHistory(prev => [execution, ...prev]);
      setOrderForm({ side: 'buy', size: '', price: '', orderType: 'limit' });
      
      // Update active agents with new trade
      agents.forEach(agent => {
        if (agent.status === 'active') {
          // Simulate agent processing the trade
          console.log(`Agent ${agent.name} processed trade:`, execution);
        }
      });

    } catch (error) {
      console.error('Trade execution failed:', error);
      alert(`Trade execution failed: ${error.message}`);
    } finally {
      setIsExecuting(false);
    }
  };

  const runAgentAnalysis = async (agentType) => {
    try {
      let agentId;
      let query;

      switch (agentType) {
        case 'market_analysis':
          agentId = '58a629bf-e6df-5bd9-bf39-7e502236d450'; // Real-Time Trading Agent
          query = `Analyze ${selectedPair} market conditions and provide trading recommendations`;
          break;
        case 'risk_assessment':
          agentId = '1d3163d7-fff2-5136-882d-240a4fa7fd43'; // Whale Activity Monitor
          query = `Assess risk factors for ${selectedPair} trading`;
          break;
        case 'technical_analysis':
          agentId = '49ca4985-1fa1-5a98-a5c7-5513adb6d32c'; // IvishXAnalyzer
          query = `Perform technical analysis on ${selectedPair}`;
          break;
        default:
          return;
      }

      const result = await vistaraAPI.callAgent(agentId, query);
      
      const analysis = {
        id: Date.now(),
        timestamp: new Date(),
        type: agentType,
        pair: selectedPair,
        result: result,
        status: 'completed'
      };

      setExecutionHistory(prev => [analysis, ...prev]);
      return result;
    } catch (error) {
      console.error('Agent analysis failed:', error);
      alert(`Analysis failed: ${error.message}`);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed': return 'text-primary';
      case 'pending': return 'text-warning';
      case 'failed': return 'text-danger';
      default: return 'text-text-muted';
    }
  };

  const currentMarket = marketData[selectedPair];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Trading Execution</h1>
          <p className="text-text-muted">Execute trades on X Layer with AI agent assistance</p>
        </div>
        <div className="flex items-center space-x-4">
          <input
            type="text"
            placeholder="Wallet Address (0x...)"
            value={walletAddress}
            onChange={(e) => setWalletAddress(e.target.value)}
            className="px-3 py-2 bg-surface border border-border rounded-lg text-sm"
          />
          <div className="px-3 py-2 bg-primary/20 rounded-lg">
            <span className="text-sm text-primary font-medium">X Layer Connected</span>
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Trading Interface */}
        <div className="lg:col-span-2 space-y-6">
          {/* Market Data */}
          <div className="glass rounded-card p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold">Market Data</h2>
              <select
                value={selectedPair}
                onChange={(e) => setSelectedPair(e.target.value)}
                className="px-3 py-2 bg-surface border border-border rounded-lg"
              >
                {tradingPairs.map(pair => (
                  <option key={pair} value={pair}>{pair}/USDC</option>
                ))}
              </select>
            </div>

            {currentMarket ? (
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary">
                    ${currentMarket.price || '0.00'}
                  </div>
                  <div className="text-sm text-text-muted">Price</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold">
                    {currentMarket.change24h || '0.00'}%
                  </div>
                  <div className="text-sm text-text-muted">24h Change</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold">
                    {currentMarket.volume || '0'}
                  </div>
                  <div className="text-sm text-text-muted">Volume</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold">
                    {currentMarket.liquidity || '0'}
                  </div>
                  <div className="text-sm text-text-muted">Liquidity</div>
                </div>
              </div>
            ) : (
              <div className="text-center py-8 text-text-muted">
                Loading market data...
              </div>
            )}
          </div>

          {/* Order Form */}
          <div className="glass rounded-card p-6">
            <h2 className="text-xl font-semibold mb-4">Place Order</h2>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Order Type</label>
                  <select
                    value={orderForm.orderType}
                    onChange={(e) => setOrderForm(prev => ({ ...prev, orderType: e.target.value }))}
                    className="w-full px-3 py-2 bg-surface border border-border rounded-lg"
                  >
                    <option value="limit">Limit Order</option>
                    <option value="market">Market Order</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Side</label>
                  <div className="flex space-x-2">
                    <button
                      onClick={() => setOrderForm(prev => ({ ...prev, side: 'buy' }))}
                      className={`flex-1 py-2 rounded-lg transition-colors ${
                        orderForm.side === 'buy'
                          ? 'bg-primary text-white'
                          : 'bg-surface hover:bg-surface-hover'
                      }`}
                    >
                      Buy
                    </button>
                    <button
                      onClick={() => setOrderForm(prev => ({ ...prev, side: 'sell' }))}
                      className={`flex-1 py-2 rounded-lg transition-colors ${
                        orderForm.side === 'sell'
                          ? 'bg-danger text-white'
                          : 'bg-surface hover:bg-surface-hover'
                      }`}
                    >
                      Sell
                    </button>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Size</label>
                  <input
                    type="number"
                    value={orderForm.size}
                    onChange={(e) => setOrderForm(prev => ({ ...prev, size: e.target.value }))}
                    placeholder="0.00"
                    className="w-full px-3 py-2 bg-surface border border-border rounded-lg"
                  />
                </div>

                {orderForm.orderType === 'limit' && (
                  <div>
                    <label className="block text-sm font-medium mb-2">Price</label>
                    <input
                      type="number"
                      value={orderForm.price}
                      onChange={(e) => setOrderForm(prev => ({ ...prev, price: e.target.value }))}
                      placeholder="0.00"
                      className="w-full px-3 py-2 bg-surface border border-border rounded-lg"
                    />
                  </div>
                )}
              </div>
            </div>

            <button
              onClick={executeOrder}
              disabled={isExecuting || !walletAddress}
              className="w-full mt-6 py-3 bg-primary hover:bg-primary-hover disabled:bg-surface disabled:text-text-muted text-white rounded-lg transition-colors flex items-center justify-center space-x-2"
            >
              {isExecuting ? (
                <>
                  <Clock className="w-4 h-4 animate-spin" />
                  <span>Executing...</span>
                </>
              ) : (
                <>
                  <Zap className="w-4 h-4" />
                  <span>Execute Order</span>
                </>
              )}
            </button>
          </div>

          {/* AI Analysis Tools */}
          <div className="glass rounded-card p-6">
            <h2 className="text-xl font-semibold mb-4">AI Analysis Tools</h2>
            
            <div className="grid md:grid-cols-3 gap-4">
              <button
                onClick={() => runAgentAnalysis('market_analysis')}
                className="p-4 bg-surface hover:bg-surface-hover rounded-lg transition-colors text-left"
              >
                <TrendingUp className="w-6 h-6 text-primary mb-2" />
                <div className="font-medium">Market Analysis</div>
                <div className="text-sm text-text-muted">Real-time market conditions</div>
              </button>

              <button
                onClick={() => runAgentAnalysis('risk_assessment')}
                className="p-4 bg-surface hover:bg-surface-hover rounded-lg transition-colors text-left"
              >
                <Shield className="w-6 h-6 text-warning mb-2" />
                <div className="font-medium">Risk Assessment</div>
                <div className="text-sm text-text-muted">Evaluate trading risks</div>
              </button>

              <button
                onClick={() => runAgentAnalysis('technical_analysis')}
                className="p-4 bg-surface hover:bg-surface-hover rounded-lg transition-colors text-left"
              >
                <DollarSign className="w-6 h-6 text-accent mb-2" />
                <div className="font-medium">Technical Analysis</div>
                <div className="text-sm text-text-muted">IvishX TA signals</div>
              </button>
            </div>
          </div>
        </div>

        {/* Execution History */}
        <div className="space-y-6">
          <h2 className="text-xl font-semibold">Execution History</h2>
          
          <div className="glass rounded-card p-4">
            <div className="space-y-3 max-h-96 overflow-y-auto">
              {executionHistory.length === 0 ? (
                <div className="text-center py-8 text-text-muted">
                  <Clock className="w-8 h-8 mx-auto mb-2 opacity-50" />
                  <p>No executions yet</p>
                </div>
              ) : (
                executionHistory.map((execution) => (
                  <div key={execution.id} className="border border-border rounded-lg p-3">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center space-x-2">
                        <div className={`w-2 h-2 rounded-full ${
                          execution.status === 'completed' ? 'bg-primary' : 
                          execution.status === 'pending' ? 'bg-warning' : 'bg-danger'
                        }`} />
                        <span className="font-medium text-sm">
                          {execution.type || `${execution.side?.toUpperCase()} ${execution.pair}`}
                        </span>
                      </div>
                      <span className="text-xs text-text-muted">
                        {execution.timestamp.toLocaleTimeString()}
                      </span>
                    </div>
                    
                    {execution.size && (
                      <div className="text-sm text-text-muted">
                        Size: {execution.size} | Price: {execution.price}
                      </div>
                    )}
                    
                    {execution.result && (
                      <div className="mt-2 text-xs bg-surface/50 rounded p-2">
                        <pre className="whitespace-pre-wrap">
                          {JSON.stringify(execution.result, null, 2).substring(0, 200)}...
                        </pre>
                      </div>
                    )}
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Quick Links */}
          <div className="glass rounded-card p-4">
            <h3 className="font-medium mb-3">Quick Links</h3>
            <div className="space-y-2">
              <a
                href="https://xlayer.tech"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-2 text-sm text-primary hover:underline"
              >
                <ExternalLink className="w-3 h-3" />
                <span>X Layer Explorer</span>
              </a>
              <a
                href="https://okie.finance"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-2 text-sm text-primary hover:underline"
              >
                <ExternalLink className="w-3 h-3" />
                <span>Okie Finance</span>
              </a>
              <a
                href="https://agents.vistara.dev/docs"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-2 text-sm text-primary hover:underline"
              >
                <ExternalLink className="w-3 h-3" />
                <span>Vistara Agents API</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}