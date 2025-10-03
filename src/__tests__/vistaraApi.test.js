import { describe, it, expect, vi, beforeEach } from 'vitest';
import axios from 'axios';
import vistaraApi from '../services/vistaraApi.js';

// Mock axios
vi.mock('axios');
const mockedAxios = vi.mocked(axios);

describe('VistaraApiService', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mockedAxios.create.mockReturnValue({
      get: vi.fn(),
      post: vi.fn(),
    });
  });

  describe('Agent Management', () => {
    it('should fetch agent list', async () => {
      const mockResponse = { data: [{ id: '1', name: 'Test Agent' }] };
      const mockApi = { get: vi.fn().mockResolvedValue(mockResponse) };
      mockedAxios.create.mockReturnValue(mockApi);

      const result = await vistaraApi.getAgentList();
      
      expect(mockApi.get).toHaveBeenCalledWith('/agent_list');
      expect(result).toEqual(mockResponse.data);
    });

    it('should search agents with query', async () => {
      const mockResponse = { data: [{ id: '1', name: 'Trading Agent' }] };
      const mockApi = { get: vi.fn().mockResolvedValue(mockResponse) };
      mockedAxios.create.mockReturnValue(mockApi);

      const result = await vistaraApi.searchAgents('trading');
      
      expect(mockApi.get).toHaveBeenCalledWith('/agent_search', {
        params: { query: 'trading' }
      });
      expect(result).toEqual(mockResponse.data);
    });

    it('should call agent with parameters', async () => {
      const mockResponse = { data: { status: 'success', result: 'executed' } };
      const mockApi = { post: vi.fn().mockResolvedValue(mockResponse) };
      mockedAxios.create.mockReturnValue(mockApi);

      const result = await vistaraApi.callAgent('agent-1', 'execute trade', { amount: 100 });
      
      expect(mockApi.post).toHaveBeenCalledWith('/agent_call?agent_id=agent-1', {
        query: 'execute trade',
        task: null,
        context: { amount: 100 }
      });
      expect(result).toEqual(mockResponse.data);
    });
  });

  describe('Tool Management', () => {
    it('should fetch tool list', async () => {
      const mockResponse = { data: [{ id: 'tool-1', name: 'Price Checker' }] };
      const mockApi = { get: vi.fn().mockResolvedValue(mockResponse) };
      mockedAxios.create.mockReturnValue(mockApi);

      const result = await vistaraApi.getToolList();
      
      expect(mockApi.get).toHaveBeenCalledWith('/tool_list');
      expect(result).toEqual(mockResponse.data);
    });

    it('should call tool with arguments', async () => {
      const mockResponse = { data: { price: 1500 } };
      const mockApi = { post: vi.fn().mockResolvedValue(mockResponse) };
      mockedAxios.create.mockReturnValue(mockApi);

      const result = await vistaraApi.callTool('price_checker', { token: 'ETH' });
      
      expect(mockApi.post).toHaveBeenCalledWith('/tool_call', {
        tool_id: 'price_checker',
        arguments: { token: 'ETH' }
      });
      expect(result).toEqual(mockResponse.data);
    });
  });

  describe('Error Handling', () => {
    it('should handle API errors gracefully', async () => {
      const mockError = new Error('Network error');
      const mockApi = { get: vi.fn().mockRejectedValue(mockError) };
      mockedAxios.create.mockReturnValue(mockApi);

      await expect(vistaraApi.getAgentList()).rejects.toThrow('Network error');
    });
  });
});