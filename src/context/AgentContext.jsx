import React, { createContext, useContext, useState, useEffect } from 'react';
import crewAIService from '../services/crewAIService';
import documentationService from '../services/documentationService';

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
  const [crewAIIntegration, setCrewAIIntegration] = useState({
    enabled: false,
    crews: [],
    documentationStatus: null
  });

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

  const deployAgent = async (template, capital, riskSettings) => {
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
      riskScore: template.riskScore,
      crewAIEnabled: false
    };

    // Optionally create a CrewAI crew for this agent
    if (crewAIIntegration.enabled) {
      try {
        const crew = await crewAIService.createTradingCrew({
          name: `${template.name} Crew`,
          strategyType: template.type,
          agentId: newAgent.id
        });
        
        newAgent.crewAIEnabled = true;
        newAgent.crewId = crew.id;
        
        setCrewAIIntegration(prev => ({
          ...prev,
          crews: [...prev.crews, crew]
        }));
      } catch (error) {
        console.error('Failed to create CrewAI crew:', error);
      }
    }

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

  // Initialize CrewAI integration
  const initializeCrewAI = async () => {
    try {
      const initialized = await crewAIService.initialize();
      if (initialized) {
        setCrewAIIntegration(prev => ({
          ...prev,
          enabled: true,
          documentationStatus: {
            xLayer: !!documentationService.xLayerDocs,
            okieFinance: !!documentationService.okieFinanceDocs,
            lastUpdated: documentationService.lastUpdated
          }
        }));
      }
    } catch (error) {
      console.error('Failed to initialize CrewAI:', error);
    }
  };

  // Toggle CrewAI integration
  const toggleCrewAI = () => {
    if (!crewAIIntegration.enabled) {
      initializeCrewAI();
    } else {
      setCrewAIIntegration(prev => ({ ...prev, enabled: false }));
    }
  };

  const value = {
    agents,
    totalProfits,
    totalFeesPaid,
    crewAIIntegration,
    deployAgent,
    pauseAgent,
    resumeAgent,
    stopAgent,
    initializeCrewAI,
    toggleCrewAI
  };

  return (
    <AgentContext.Provider value={value}>
      {children}
    </AgentContext.Provider>
  );
};