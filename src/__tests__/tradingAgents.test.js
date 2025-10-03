import { describe, it, expect, vi, beforeEach } from 'vitest';
import tradingAgentService, { XLAYER_TRADING_AGENT, OKIE_FINANCE_AGENT, MULTI_PROTOCOL_AGENT } from '../services/tradingAgents.js';
import vistaraApi from '../services/vistaraApi.js';

// Mock the vistaraApi
vi.mock('../services/vistaraApi.js');

describe('TradingAgentService', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe('Agent Configurations', () => {
    it('should have valid X Layer agent configuration', () => {
      expect(XLAYER_TRADING_AGENT).toHaveProperty('name');
      expect(XLAYER_TRADING_AGENT).toHaveProperty('agents');
      expect(XLAYER_TRADING_AGENT).toHaveProperty('tasks');
      expect(XLAYER_TRADING_AGENT.agents).toHaveProperty('xlayer_trader');
      expect(XLAYER_TRADING_AGENT.agents).toHaveProperty('risk_analyst');
    });

    it('should have valid Okie Finance agent configuration', () => {
      expect(OKIE_FINANCE_AGENT).toHaveProperty('name');
      expect(OKIE_FINANCE_AGENT).toHaveProperty('agents');
      expect(OKIE_FINANCE_AGENT).toHaveProperty('tasks');
      expect(OKIE_FINANCE_AGENT.agents).toHaveProperty('yield_farmer');
      expect(OKIE_FINANCE_AGENT.agents).toHaveProperty('portfolio_optimizer');
    });

    it('should have valid Multi-Protocol agent configuration', () => {
      expect(MULTI_PROTOCOL_AGENT).toHaveProperty('name');
      expect(MULTI_PROTOCOL_AGENT).toHaveProperty('agents');
      expect(MULTI_PROTOCOL_AGENT).toHaveProperty('tasks');
      expect(MULTI_PROTOCOL_AGENT.agents).toHaveProperty('arbitrage_hunter');
      expect(MULTI_PROTOCOL_AGENT.agents).toHaveProperty('strategy_coordinator');
    });
  });

  describe('Agent Deployment', () => {
    it('should deploy X Layer agent successfully', async () => {
      const mockResponse = { id: 'xlayer-agent-1', status: 'deployed' };
      vistaraApi.saveAgent.mockResolvedValue(mockResponse);

      const result = await tradingAgentService.deployXLayerAgent();

      expect(vistaraApi.saveAgent).toHaveBeenCalledWith(XLAYER_TRADING_AGENT);
      expect(result).toEqual(mockResponse);
      expect(tradingAgentService.getAgentStatus('xlayer')).toEqual(mockResponse);
    });

    it('should deploy Okie Finance agent successfully', async () => {
      const mockResponse = { id: 'okie-agent-1', status: 'deployed' };
      vistaraApi.saveAgent.mockResolvedValue(mockResponse);

      const result = await tradingAgentService.deployOkieFinanceAgent();

      expect(vistaraApi.saveAgent).toHaveBeenCalledWith(OKIE_FINANCE_AGENT);
      expect(result).toEqual(mockResponse);
      expect(tradingAgentService.getAgentStatus('okie')).toEqual(mockResponse);
    });

    it('should deploy Multi-Protocol agent successfully', async () => {
      const mockResponse = { id: 'multi-agent-1', status: 'deployed' };
      vistaraApi.saveAgent.mockResolvedValue(mockResponse);

      const result = await tradingAgentService.deployMultiProtocolAgent();

      expect(vistaraApi.saveAgent).toHaveBeenCalledWith(MULTI_PROTOCOL_AGENT);
      expect(result).toEqual(mockResponse);
      expect(tradingAgentService.getAgentStatus('multi')).toEqual(mockResponse);
    });
  });

  describe('Strategy Execution', () => {
    beforeEach(async () => {
      // Deploy agents for testing
      vistaraApi.saveAgent.mockResolvedValue({ id: 'test-agent-1' });
      await tradingAgentService.deployXLayerAgent();
      await tradingAgentService.deployOkieFinanceAgent();
      await tradingAgentService.deployMultiProtocolAgent();
    });

    it('should execute X Layer trade strategy', async () => {
      const mockResponse = { status: 'success', profit: 10.5, transactionHash: '0x123...' };
      vistaraApi.callAgent.mockResolvedValue(mockResponse);

      const result = await tradingAgentService.executeXLayerTrade(
        'USDC/WETH',
        100,
        2.5,
        'arbitrage'
      );

      expect(vistaraApi.callAgent).toHaveBeenCalledWith(
        'test-agent-1',
        'Execute arbitrage trade for USDC/WETH with 100 tokens and 2.5% slippage tolerance',
        {
          token_pair: 'USDC/WETH',
          amount: 100,
          slippage_tolerance: 2.5,
          strategy_type: 'arbitrage'
        }
      );
      expect(result).toEqual(mockResponse);
    });

    it('should execute Okie Finance strategy', async () => {
      const mockResponse = { status: 'success', apy: 15.2, poolTokens: 50 };
      vistaraApi.callAgent.mockResolvedValue(mockResponse);

      const result = await tradingAgentService.executeOkieStrategy(
        '0x123...abc',
        500,
        'yield_farming',
        '30d'
      );

      expect(vistaraApi.callAgent).toHaveBeenCalledWith(
        'test-agent-1',
        'Execute yield_farming strategy on pool 0x123...abc with 500 deposit for 30d',
        {
          pool_address: '0x123...abc',
          deposit_amount: 500,
          strategy: 'yield_farming',
          duration: '30d'
        }
      );
      expect(result).toEqual(mockResponse);
    });

    it('should execute multi-protocol strategy', async () => {
      const mockResponse = { status: 'success', arbitrageProfit: 25.8, protocols: ['X Layer', 'Okie Finance'] };
      vistaraApi.callAgent.mockResolvedValue(mockResponse);

      const result = await tradingAgentService.executeMultiProtocolStrategy(
        ['X Layer', 'Okie Finance'],
        'cross_protocol_arbitrage',
        1000,
        'medium'
      );

      expect(vistaraApi.callAgent).toHaveBeenCalledWith(
        'test-agent-1',
        'Execute cross_protocol_arbitrage strategy across X Layer, Okie Finance with 1000 capital at medium risk level',
        {
          protocols: ['X Layer', 'Okie Finance'],
          strategy_type: 'cross_protocol_arbitrage',
          capital_amount: 1000,
          risk_level: 'medium'
        }
      );
      expect(result).toEqual(mockResponse);
    });
  });

  describe('Error Handling', () => {
    it('should handle deployment errors', async () => {
      const mockError = new Error('Deployment failed');
      vistaraApi.saveAgent.mockRejectedValue(mockError);

      await expect(tradingAgentService.deployXLayerAgent()).rejects.toThrow('Deployment failed');
    });

    it('should handle execution errors when agent not deployed', async () => {
      await expect(
        tradingAgentService.executeXLayerTrade('USDC/WETH', 100, 2.5, 'arbitrage')
      ).rejects.toThrow('X Layer agent not deployed');
    });
  });
});