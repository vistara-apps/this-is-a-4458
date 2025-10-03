// Basic tests for the services
import documentationService from '../services/documentationService';
import crewAIService from '../services/crewAIService';
import tradeExecutionService from '../services/tradeExecutionService';

describe('Documentation Service', () => {
  test('should initialize with fallback data', async () => {
    const result = await documentationService.initialize();
    expect(result).toBe(true);
    expect(documentationService.xLayerDocs).toBeDefined();
    expect(documentationService.okieFinanceDocs).toBeDefined();
  });

  test('should provide combined docs', () => {
    const docs = documentationService.getCombinedDocs();
    expect(docs.xLayer).toBeDefined();
    expect(docs.okieFinance).toBeDefined();
  });

  test('should detect when refresh is needed', () => {
    documentationService.lastUpdated = new Date(Date.now() - 35 * 60 * 1000); // 35 minutes ago
    expect(documentationService.needsRefresh()).toBe(true);
  });
});

describe('CrewAI Service', () => {
  test('should initialize successfully', async () => {
    const result = await crewAIService.initialize();
    expect(result).toBe(true);
    expect(crewAIService.isInitialized).toBe(true);
  });

  test('should create trading crew', async () => {
    await crewAIService.initialize();
    const crew = await crewAIService.createTradingCrew({
      name: 'Test Crew',
      strategyType: 'arbitrage'
    });
    
    expect(crew).toBeDefined();
    expect(crew.name).toBe('Test Crew');
    expect(crew.agents.length).toBeGreaterThan(0);
    expect(crew.tasks.length).toBeGreaterThan(0);
  });

  test('should execute crew tasks', async () => {
    await crewAIService.initialize();
    const crew = await crewAIService.createTradingCrew({
      name: 'Test Execution Crew',
      strategyType: 'scalping'
    });
    
    const executedCrew = await crewAIService.executeCrew(crew.id);
    expect(executedCrew.status).toBe('completed');
  });
});

describe('Trade Execution Service', () => {
  test('should initialize with network config', async () => {
    const result = await tradeExecutionService.initialize();
    expect(result).toBe(true);
    expect(tradeExecutionService.isInitialized).toBe(true);
  });

  test('should calculate optimal route', async () => {
    await tradeExecutionService.initialize();
    const route = await tradeExecutionService.calculateOptimalRoute('USDC', 'WETH', 100);
    
    expect(route).toBeDefined();
    expect(route.path).toContain('USDC');
    expect(route.path).toContain('WETH');
    expect(route.expectedOutput).toBeGreaterThan(0);
  });

  test('should execute swap simulation', async () => {
    await tradeExecutionService.initialize();
    const result = await tradeExecutionService.executeSwap({
      tokenIn: 'USDC',
      tokenOut: 'WETH',
      amountIn: 100,
      minAmountOut: 0.04,
      walletAddress: '0x742d35cc6c6c6c6c6c6c6c6c6c6c6c6ca8b3'
    });
    
    expect(result).toBeDefined();
    expect(typeof result.success).toBe('boolean');
    if (result.success) {
      expect(result.transactionHash).toBeDefined();
      expect(result.amountOut).toBeGreaterThan(0);
    }
  });

  test('should get network status', () => {
    const status = tradeExecutionService.getNetworkStatus();
    expect(status.chainId).toBe(196);
    expect(status.gasPrice).toBeDefined();
  });
});

describe('Integration Tests', () => {
  test('should integrate all services', async () => {
    // Initialize all services
    await documentationService.initialize();
    await crewAIService.initialize();
    await tradeExecutionService.initialize();
    
    // Create and execute a crew
    const crew = await crewAIService.createTradingCrew({
      name: 'Integration Test Crew',
      strategyType: 'arbitrage'
    });
    
    await crewAIService.executeCrew(crew.id);
    
    // Execute a trade via crew
    const tradeResult = await crewAIService.executeTradeViaCrew(crew.id, {
      tokenIn: 'USDC',
      tokenOut: 'WETH',
      amountIn: 50,
      minAmountOut: 0.02,
      walletAddress: '0x742d35cc6c6c6c6c6c6c6c6c6c6c6c6ca8b3'
    });
    
    expect(tradeResult).toBeDefined();
    expect(typeof tradeResult.success).toBe('boolean');
  });
});