import React, { createContext, useContext, useState, useEffect } from 'react';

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
      winRate: template.backtestWinRate || 75,
      avgProfitPerTrade: template.avgProfitPerTrade || 2.5,
      riskScore: template.riskScore || 50,
      isCrewAI: template.type === 'crewai',
      vistaraAgentId: template.vistaraAgentId || null,
      features: template.features || []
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

  const value = {
    agents,
    totalProfits,
    totalFeesPaid,
    deployAgent,
    pauseAgent,
    resumeAgent,
    stopAgent
  };

  return (
    <AgentContext.Provider value={value}>
      {children}
    </AgentContext.Provider>
  );
};