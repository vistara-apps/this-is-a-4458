import React, { createContext, useContext, useState, useEffect } from 'react';
import vistaraApi from '../services/vistaraApi.js';
import tradingAgentService from '../services/tradingAgents.js';

const AgentContext = createContext();

export const useAgent = () => {
  const context = useContext(AgentContext);
  if (!context) {
    throw new Error('useAgent must be used within AgentProvider');
  }
  return context;
};

export const AgentProvider = ({ children }) => {
  const [agents, setAgents] = useState([]);
  const [totalProfits, setTotalProfits] = useState(0);
  const [totalFeesPaid, setTotalFeesPaid] = useState(0);
  const [vistaraAgents, setVistaraAgents] = useState([]);
  const [executions, setExecutions] = useState([]);
  const [isConnectedToVistara, setIsConnectedToVistara] = useState(false);

  // Initialize Vistara connection
  useEffect(() => {
    const initializeVistara = async () => {
      try {
        await vistaraApi.healthCheck();
        setIsConnectedToVistara(true);
        
        // Load available agents
        const agentList = await vistaraApi.getAgentList();
        setVistaraAgents(agentList);
        
        // Load recent executions
        const recentExecutions = await vistaraApi.getExecutions(10);
        setExecutions(recentExecutions);
      } catch (error) {
        console.error('Failed to connect to Vistara API:', error);
        setIsConnectedToVistara(false);
      }
    };

    initializeVistara();
  }, []);

  // Simulate real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      setAgents(prevAgents => 
        prevAgents.map(agent => {
          if (agent.status === 'active') {
            const randomChange = (Math.random() - 0.5) * 2; // -1 to 1
            const newPnL = agent.currentPnL + randomChange;
            
            return {
              ...agent,
              currentPnL: newPnL,
              lastTradeAt: new Date(),
              trades: [
                ...agent.trades,
                ...(Math.random() > 0.7 ? [{
                  id: Date.now(),
                  timestamp: new Date(),
                  tokenIn: 'USDC',
                  tokenOut: 'WETH',
                  amountIn: 100,
                  amountOut: 0.05,
                  profit: randomChange,
                  slippage: Math.random() * 2,
                  gasCost: 0.1
                }] : [])
              ]
            };
          }
          return agent;
        })
      );
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const deployAgent = (template, capital, riskSettings) => {
    const newAgent = {
      id: Date.now().toString(),
      templateType: template.type,
      name: template.name,
      status: 'active',
      capitalAllocated: capital,
      currentPnL: 0,
      createdAt: new Date(),
      lastTradeAt: new Date(),
      riskSettings: riskSettings || {
        maxSlippage: 5,
        maxIL: 3,
        gasLimit: 1000000
      },
      fallbackEnabled: true,
      trades: [],
      winRate: template.backtestWinRate,
      avgProfitPerTrade: template.avgProfitPerTrade,
      riskScore: template.riskScore
    };

    setAgents(prev => [...prev, newAgent]);
    return newAgent;
  };

  const pauseAgent = (agentId) => {
    setAgents(prev => 
      prev.map(agent => 
        agent.id === agentId 
          ? { ...agent, status: 'paused' }
          : agent
      )
    );
  };

  const resumeAgent = (agentId) => {
    setAgents(prev => 
      prev.map(agent => 
        agent.id === agentId 
          ? { ...agent, status: 'active' }
          : agent
      )
    );
  };

  const stopAgent = (agentId) => {
    setAgents(prev => 
      prev.map(agent => 
        agent.id === agentId 
          ? { ...agent, status: 'stopped' }
          : agent
      )
    );
  };

  // Vistara Agent Integration Methods
  const deployVistaraAgent = async (agentType, config) => {
    try {
      let result;
      switch (agentType) {
        case 'xlayer':
          result = await tradingAgentService.deployXLayerAgent();
          break;
        case 'okie':
          result = await tradingAgentService.deployOkieFinanceAgent();
          break;
        case 'multi':
          result = await tradingAgentService.deployMultiProtocolAgent();
          break;
        default:
          throw new Error(`Unknown agent type: ${agentType}`);
      }
      
      // Add to local agents list
      const newAgent = {
        id: result.id || Date.now().toString(),
        templateType: agentType,
        name: result.name || `${agentType} Agent`,
        status: 'active',
        capitalAllocated: config.capital || 0,
        currentPnL: 0,
        createdAt: new Date(),
        lastTradeAt: new Date(),
        riskSettings: config.riskSettings || {},
        fallbackEnabled: true,
        trades: [],
        winRate: 0,
        avgProfitPerTrade: 0,
        riskScore: config.riskScore || 50,
        vistaraAgent: true,
        vistaraId: result.id
      };
      
      setAgents(prev => [...prev, newAgent]);
      return newAgent;
    } catch (error) {
      console.error('Error deploying Vistara agent:', error);
      throw error;
    }
  };

  const executeVistaraStrategy = async (agentId, strategy, params) => {
    try {
      const agent = agents.find(a => a.id === agentId);
      if (!agent || !agent.vistaraAgent) {
        throw new Error('Agent not found or not a Vistara agent');
      }

      let result;
      switch (agent.templateType) {
        case 'xlayer':
          result = await tradingAgentService.executeXLayerTrade(
            params.tokenPair,
            params.amount,
            params.slippageTolerance,
            strategy
          );
          break;
        case 'okie':
          result = await tradingAgentService.executeOkieStrategy(
            params.poolAddress,
            params.depositAmount,
            strategy,
            params.duration
          );
          break;
        case 'multi':
          result = await tradingAgentService.executeMultiProtocolStrategy(
            params.protocols,
            strategy,
            params.capitalAmount,
            params.riskLevel
          );
          break;
        default:
          throw new Error(`Unknown strategy for agent type: ${agent.templateType}`);
      }

      // Update agent with execution result
      setAgents(prev => 
        prev.map(a => 
          a.id === agentId 
            ? { 
                ...a, 
                lastTradeAt: new Date(),
                trades: [...a.trades, {
                  id: Date.now(),
                  timestamp: new Date(),
                  strategy: strategy,
                  params: params,
                  result: result,
                  profit: result.profit || 0
                }]
              }
            : a
        )
      );

      return result;
    } catch (error) {
      console.error('Error executing Vistara strategy:', error);
      throw error;
    }
  };

  const getVistaraExecutions = async (limit = 10) => {
    try {
      const executions = await vistaraApi.getExecutions(limit);
      setExecutions(executions);
      return executions;
    } catch (error) {
      console.error('Error fetching Vistara executions:', error);
      throw error;
    }
  };

  const value = {
    agents,
    totalProfits,
    totalFeesPaid,
    deployAgent,
    pauseAgent,
    resumeAgent,
    stopAgent,
    // Vistara Integration
    vistaraAgents,
    executions,
    isConnectedToVistara,
    deployVistaraAgent,
    executeVistaraStrategy,
    getVistaraExecutions
  };

  return (
    <AgentContext.Provider value={value}>
      {children}
    </AgentContext.Provider>
  );
};