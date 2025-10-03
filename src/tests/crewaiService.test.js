/**
 * Tests for CrewAI Service
 */

import crewaiService from '../services/crewaiService';

// Mock axios for testing
jest.mock('axios');

describe('CrewAI Service', () => {
  beforeEach(() => {
    // Reset service state before each test
    crewaiService.agents.clear();
  });

  describe('Documentation Monitoring', () => {
    test('should initialize with correct documentation sources', () => {
      const docStatus = crewaiService.getDocumentationStatus();
      
      expect(docStatus).toHaveProperty('xlayer');
      expect(docStatus).toHaveProperty('okieFinance');
      expect(docStatus.xlayer.name).toBe('X Layer');
      expect(docStatus.okieFinance.name).toBe('Okie Finance');
      expect(docStatus.xlayer.urls).toHaveLength(4);
      expect(docStatus.okieFinance.urls).toHaveLength(4);
    });

    test('should check documentation updates', async () => {
      const results = await crewaiService.checkDocumentationUpdates();
      
      expect(results).toHaveProperty('xlayer');
      expect(results).toHaveProperty('okieFinance');
      
      // Check structure of results
      Object.values(results).forEach(result => {
        expect(result).toHaveProperty('lastChecked');
        expect(result).toHaveProperty('source');
        expect(result.lastChecked).toBeInstanceOf(Date);
      });
    });

    test('should handle documentation check errors gracefully', async () => {
      // Mock a service that throws an error
      const originalSimulateDocCheck = crewaiService.simulateDocCheck;
      crewaiService.simulateDocCheck = jest.fn().mockRejectedValue(new Error('Network error'));
      
      const results = await crewaiService.checkDocumentationUpdates();
      
      expect(results.xlayer).toHaveProperty('error');
      expect(results.okieFinance).toHaveProperty('error');
      
      // Restore original method
      crewaiService.simulateDocCheck = originalSimulateDocCheck;
    });
  });

  describe('Agent Management', () => {
    test('should deploy a new CrewAI agent', async () => {
      const config = {
        name: 'Test Agent',
        strategy: 'balanced',
        capital: 1000,
        riskLevel: 'medium'
      };

      const agent = await crewaiService.deployTradingAgent(config);
      
      expect(agent).toHaveProperty('id');
      expect(agent).toHaveProperty('name', 'Test Agent');
      expect(agent).toHaveProperty('type', 'crewai_powered');
      expect(agent).toHaveProperty('status', 'initializing');
      expect(agent).toHaveProperty('crew');
      expect(agent).toHaveProperty('performance');
      
      // Check crew structure
      expect(agent.crew).toHaveProperty('agents');
      expect(agent.crew.agents).toHaveLength(4);
      expect(agent.crew.agents[0]).toHaveProperty('role', 'Documentation Analyst');
    });

    test('should manage agent lifecycle', async () => {
      const config = { name: 'Test Agent', capital: 1000 };
      const agent = await crewaiService.deployTradingAgent(config);
      const agentId = agent.id;
      
      // Test pause
      crewaiService.pauseAgent(agentId);
      const pausedAgent = crewaiService.agents.get(agentId);
      expect(pausedAgent.status).toBe('paused');
      
      // Test resume
      crewaiService.resumeAgent(agentId);
      const resumedAgent = crewaiService.agents.get(agentId);
      expect(resumedAgent.status).toBe('active');
      
      // Test stop
      crewaiService.stopAgent(agentId);
      const stoppedAgent = crewaiService.agents.get(agentId);
      expect(stoppedAgent.status).toBe('stopped');
    });

    test('should get active agents', async () => {
      const config1 = { name: 'Agent 1', capital: 1000 };
      const config2 = { name: 'Agent 2', capital: 2000 };
      
      await crewaiService.deployTradingAgent(config1);
      await crewaiService.deployTradingAgent(config2);
      
      const activeAgents = crewaiService.getActiveAgents();
      expect(activeAgents).toHaveLength(2);
      expect(activeAgents[0].name).toBe('Agent 1');
      expect(activeAgents[1].name).toBe('Agent 2');
    });
  });

  describe('Market Analysis', () => {
    test('should analyze market conditions', async () => {
      const analysis = await crewaiService.analyzeMarket();
      
      expect(analysis).toHaveProperty('timestamp');
      expect(analysis).toHaveProperty('volatility');
      expect(analysis).toHaveProperty('liquidity');
      expect(analysis).toHaveProperty('gasPrice');
      expect(analysis).toHaveProperty('opportunities');
      expect(analysis).toHaveProperty('riskLevel');
      
      expect(analysis.timestamp).toBeInstanceOf(Date);
      expect(typeof analysis.volatility).toBe('number');
      expect(typeof analysis.liquidity).toBe('number');
      expect(typeof analysis.gasPrice).toBe('number');
      expect(typeof analysis.opportunities).toBe('number');
      expect(['low', 'medium', 'high']).toContain(analysis.riskLevel);
    });

    test('should determine trade execution conditions', async () => {
      const marketAnalysis = {
        opportunities: 3,
        riskLevel: 'medium',
        gasPrice: 30
      };
      
      const docUpdates = {
        xlayer: { status: 'current' },
        okieFinance: { status: 'current' }
      };
      
      const shouldTrade = crewaiService.shouldExecuteTrade(marketAnalysis, docUpdates);
      expect(typeof shouldTrade).toBe('boolean');
    });
  });

  describe('Trade Execution', () => {
    test('should execute trades for active agents', async () => {
      const config = { name: 'Test Agent', capital: 1000 };
      const agent = await crewaiService.deployTradingAgent(config);
      
      const marketAnalysis = {
        opportunities: 3,
        riskLevel: 'low',
        gasPrice: 25
      };
      
      const trade = await crewaiService.executeTrade(agent.id, marketAnalysis);
      
      expect(trade).toHaveProperty('id');
      expect(trade).toHaveProperty('timestamp');
      expect(trade).toHaveProperty('type');
      expect(trade).toHaveProperty('tokenIn');
      expect(trade).toHaveProperty('tokenOut');
      expect(trade).toHaveProperty('profit');
      expect(trade).toHaveProperty('gasUsed');
      expect(trade).toHaveProperty('slippage');
      expect(trade).toHaveProperty('executionTime');
      
      // Check that agent performance was updated
      const updatedAgent = crewaiService.agents.get(agent.id);
      expect(updatedAgent.performance.totalTrades).toBe(1);
    });

    test('should handle trade execution errors', async () => {
      const invalidAgentId = 'non-existent-agent';
      const marketAnalysis = { opportunities: 3, riskLevel: 'low', gasPrice: 25 };
      
      const trade = await crewaiService.executeTrade(invalidAgentId, marketAnalysis);
      expect(trade).toBeUndefined();
    });
  });

  describe('CrewAI Integration', () => {
    test('should initialize CrewAI with correct configuration', async () => {
      const crew = await crewaiService.initializeCrewAI();
      
      expect(crew).toHaveProperty('agents');
      expect(crew).toHaveProperty('tasks');
      expect(crew.agents).toHaveLength(4);
      expect(crew.tasks).toHaveLength(4);
      
      // Check agent roles
      const roles = crew.agents.map(agent => agent.role);
      expect(roles).toContain('Documentation Analyst');
      expect(roles).toContain('Trading Strategy Analyst');
      expect(roles).toContain('Risk Manager');
      expect(roles).toContain('Trade Executor');
      
      // Check that each agent has required properties
      crew.agents.forEach(agent => {
        expect(agent).toHaveProperty('role');
        expect(agent).toHaveProperty('goal');
        expect(agent).toHaveProperty('backstory');
        expect(agent).toHaveProperty('tools');
        expect(agent.tools).toBeInstanceOf(Array);
      });
    });
  });
});