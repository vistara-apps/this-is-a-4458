import { describe, it, expect, vi, beforeEach } from 'vitest';
import axios from 'axios';

// Mock axios
vi.mock('axios');
const mockedAxios = vi.mocked(axios, true);

// Create a mock axios instance
const mockAxiosInstance = {
  get: vi.fn(),
  post: vi.fn(),
  put: vi.fn(),
  delete: vi.fn(),
};

describe('VistaraAPI', () => {
  let vistaraAPI;

  beforeEach(() => {
    vi.clearAllMocks();
    mockedAxios.create.mockReturnValue(mockAxiosInstance);
    
    // Dynamically import the API after mocking
    return import('../services/vistaraAPI').then(module => {
      vistaraAPI = module.default;
    });
  });

  describe('getAgents', () => {
    it('should fetch agents successfully', async () => {
      const mockAgents = {
        agents: [
          { id: '1', name: 'Test Agent', description: 'Test description' }
        ]
      };
      
      mockAxiosInstance.get.mockResolvedValue({ data: mockAgents });
      
      const result = await vistaraAPI.getAgents();
      
      expect(mockAxiosInstance.get).toHaveBeenCalledWith('/agent_list');
      expect(result).toEqual(mockAgents);
    });

    it('should handle errors gracefully', async () => {
      mockAxiosInstance.get.mockRejectedValue(new Error('Network error'));
      
      await expect(vistaraAPI.getAgents()).rejects.toThrow('Failed to fetch agents');
    });
  });

  describe('callAgent', () => {
    it('should call agent with correct parameters', async () => {
      const mockResponse = { result: 'success' };
      mockAxiosInstance.post.mockResolvedValue({ data: mockResponse });
      
      const result = await vistaraAPI.callAgent('agent-123', 'test query', 'test task', { context: 'test' });
      
      expect(mockAxiosInstance.post).toHaveBeenCalledWith(
        '/agent_call',
        {
          query: 'test query',
          task: 'test task',
          context: { context: 'test' }
        },
        {
          params: { agent_id: 'agent-123' }
        }
      );
      expect(result).toEqual(mockResponse);
    });
  });

  describe('executeTrade', () => {
    it('should execute trade with correct parameters', async () => {
      const mockResponse = { trade_id: '12345', status: 'executed' };
      mockAxiosInstance.post.mockResolvedValue({ data: mockResponse });
      
      const result = await vistaraAPI.executeTrade('BTC', 'buy', 0.1, 45000, '0x123...', 5);
      
      expect(mockAxiosInstance.post).toHaveBeenCalledWith('/tool_call', {
        tool_id: '8713fd6d-ff9a-5f98-b686-a466dbaab213',
        arguments: {
          symbol: 'BTC',
          side: 'buy',
          size: 0.1,
          price: 45000,
          user_address: '0x123...',
          builder_fee_bps: 5
        }
      });
      expect(result).toEqual(mockResponse);
    });
  });

  describe('createTradingAgent', () => {
    it('should create trading agent workflow', async () => {
      const mockResponse = { workflow_id: 'workflow-123' };
      mockAxiosInstance.post.mockResolvedValue({ data: mockResponse });
      
      const result = await vistaraAPI.createTradingAgent(
        'Test Agent',
        'Test Description',
        'scalping',
        { maxSlippage: 5 }
      );
      
      expect(mockAxiosInstance.post).toHaveBeenCalledWith('/save_agent', expect.objectContaining({
        name: 'Test Agent',
        description: 'Test Description',
        agents: expect.objectContaining({
          market_analyst: expect.any(Object),
          risk_manager: expect.any(Object),
          trade_executor: expect.any(Object)
        }),
        tasks: expect.objectContaining({
          analyze_market: expect.any(Object),
          assess_risk: expect.any(Object),
          execute_trade: expect.any(Object)
        })
      }));
      expect(result).toEqual(mockResponse);
    });
  });
});