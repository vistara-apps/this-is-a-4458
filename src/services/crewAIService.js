import documentationService from './documentationService';
import tradeExecutionService from './tradeExecutionService';

class CrewAIService {
  constructor() {
    this.agents = new Map();
    this.crews = new Map();
    this.isInitialized = false;
  }

  // Initialize CrewAI service
  async initialize() {
    try {
      // Initialize documentation service first
      await documentationService.initialize();
      
      // Create base agent templates
      this.createBaseAgents();
      
      this.isInitialized = true;
      return true;
    } catch (error) {
      console.error('Failed to initialize CrewAI service:', error);
      return false;
    }
  }

  // Create base agent templates
  createBaseAgents() {
    // Documentation Agent - reads and interprets docs
    this.agents.set('documentation_agent', {
      role: 'Documentation Specialist',
      goal: 'Analyze and interpret X Layer and Okie Finance documentation to provide accurate trading parameters',
      backstory: 'Expert in blockchain documentation analysis with deep knowledge of DeFi protocols',
      capabilities: [
        'parse_protocol_docs',
        'extract_contract_addresses',
        'identify_trading_parameters',
        'validate_api_endpoints'
      ],
      tools: ['doc_parser', 'contract_analyzer', 'api_validator']
    });

    // Trading Strategy Agent - creates trading logic
    this.agents.set('strategy_agent', {
      role: 'Trading Strategy Architect',
      goal: 'Design and optimize trading strategies based on market conditions and protocol capabilities',
      backstory: 'Quantitative analyst with expertise in DeFi trading strategies and risk management',
      capabilities: [
        'analyze_market_conditions',
        'design_trading_strategies',
        'calculate_risk_metrics',
        'optimize_parameters'
      ],
      tools: ['market_analyzer', 'strategy_optimizer', 'risk_calculator']
    });

    // Execution Agent - handles trade execution
    this.agents.set('execution_agent', {
      role: 'Trade Execution Specialist',
      goal: 'Execute trades efficiently while minimizing slippage and gas costs',
      backstory: 'Expert in blockchain transaction optimization and MEV protection',
      capabilities: [
        'execute_swaps',
        'optimize_gas',
        'handle_slippage',
        'monitor_execution',
        'execute_arbitrage',
        'batch_transactions'
      ],
      tools: ['swap_executor', 'gas_optimizer', 'slippage_monitor', 'arbitrage_executor']
    });

    // Risk Management Agent - monitors and manages risks
    this.agents.set('risk_agent', {
      role: 'Risk Management Officer',
      goal: 'Monitor and mitigate trading risks in real-time',
      backstory: 'Risk management specialist with focus on DeFi protocol risks and market volatility',
      capabilities: [
        'monitor_positions',
        'calculate_var',
        'detect_anomalies',
        'trigger_stops'
      ],
      tools: ['risk_monitor', 'var_calculator', 'anomaly_detector']
    });
  }

  // Create a trading crew with specific agents
  async createTradingCrew(agentConfig) {
    const crewId = `crew_${Date.now()}`;
    
    const crew = {
      id: crewId,
      name: agentConfig.name || 'Trading Crew',
      agents: [],
      tasks: [],
      status: 'idle',
      createdAt: new Date(),
      config: agentConfig
    };

    // Add required agents based on strategy type
    const requiredAgents = this.getRequiredAgents(agentConfig.strategyType);
    
    for (const agentType of requiredAgents) {
      const agentTemplate = this.agents.get(agentType);
      if (agentTemplate) {
        const agent = {
          ...agentTemplate,
          id: `${agentType}_${crewId}`,
          crewId: crewId,
          status: 'ready',
          context: await this.getAgentContext(agentType)
        };
        crew.agents.push(agent);
      }
    }

    // Create initial tasks
    crew.tasks = await this.createInitialTasks(agentConfig, crew.agents);

    this.crews.set(crewId, crew);
    return crew;
  }

  // Get required agents for strategy type
  getRequiredAgents(strategyType) {
    const agentMap = {
      'scalping': ['documentation_agent', 'strategy_agent', 'execution_agent', 'risk_agent'],
      'arbitrage': ['documentation_agent', 'strategy_agent', 'execution_agent', 'risk_agent'],
      'memecoin': ['documentation_agent', 'strategy_agent', 'execution_agent', 'risk_agent'],
      'yield_farming': ['documentation_agent', 'strategy_agent', 'risk_agent'],
      'liquidity_provision': ['documentation_agent', 'strategy_agent', 'risk_agent']
    };

    return agentMap[strategyType] || ['documentation_agent', 'strategy_agent', 'execution_agent'];
  }

  // Get context for specific agent type
  async getAgentContext(agentType) {
    const docs = documentationService.getCombinedDocs();
    
    const contextMap = {
      'documentation_agent': {
        xLayerDocs: docs.xLayer,
        okieFinanceDocs: docs.okieFinance,
        lastUpdated: docs.lastUpdated
      },
      'strategy_agent': {
        availablePools: docs.okieFinance?.pools || [],
        supportedTokens: docs.okieFinance?.tokens || [],
        networkConfig: docs.xLayer?.network || {}
      },
      'execution_agent': {
        contractAddresses: docs.xLayer?.contracts || {},
        gasSettings: docs.xLayer?.gasSettings || {},
        apiEndpoints: docs.xLayer?.apis || {}
      },
      'risk_agent': {
        riskParameters: {
          maxSlippage: 5,
          maxDrawdown: 10,
          stopLoss: 5,
          positionSize: 0.1
        },
        monitoringConfig: {
          checkInterval: 5000,
          alertThresholds: {
            slippage: 3,
            gasPrice: 50
          }
        }
      }
    };

    return contextMap[agentType] || {};
  }

  // Create initial tasks for the crew
  async createInitialTasks(config, agents) {
    const tasks = [];

    // Documentation analysis task
    if (agents.find(a => a.role === 'Documentation Specialist')) {
      tasks.push({
        id: `doc_analysis_${Date.now()}`,
        description: 'Analyze X Layer and Okie Finance documentation for trading parameters',
        assignedAgent: 'documentation_agent',
        status: 'pending',
        priority: 'high',
        expectedOutput: 'Structured trading parameters and contract information',
        dependencies: []
      });
    }

    // Strategy design task
    if (agents.find(a => a.role === 'Trading Strategy Architect')) {
      tasks.push({
        id: `strategy_design_${Date.now()}`,
        description: `Design ${config.strategyType} trading strategy with risk parameters`,
        assignedAgent: 'strategy_agent',
        status: 'pending',
        priority: 'high',
        expectedOutput: 'Optimized trading strategy with entry/exit rules',
        dependencies: ['doc_analysis']
      });
    }

    // Execution setup task
    if (agents.find(a => a.role === 'Trade Execution Specialist')) {
      tasks.push({
        id: `execution_setup_${Date.now()}`,
        description: 'Setup trade execution pipeline with gas optimization',
        assignedAgent: 'execution_agent',
        status: 'pending',
        priority: 'medium',
        expectedOutput: 'Ready-to-use execution pipeline',
        dependencies: ['strategy_design']
      });
    }

    // Risk monitoring task
    if (agents.find(a => a.role === 'Risk Management Officer')) {
      tasks.push({
        id: `risk_setup_${Date.now()}`,
        description: 'Configure risk monitoring and alert systems',
        assignedAgent: 'risk_agent',
        status: 'pending',
        priority: 'medium',
        expectedOutput: 'Active risk monitoring system',
        dependencies: ['strategy_design']
      });
    }

    return tasks;
  }

  // Execute a crew's tasks
  async executeCrew(crewId) {
    const crew = this.crews.get(crewId);
    if (!crew) {
      throw new Error(`Crew ${crewId} not found`);
    }

    crew.status = 'running';
    
    try {
      // Execute tasks in dependency order
      const sortedTasks = this.sortTasksByDependencies(crew.tasks);
      
      for (const task of sortedTasks) {
        await this.executeTask(task, crew);
      }
      
      crew.status = 'completed';
      return crew;
    } catch (error) {
      crew.status = 'error';
      crew.error = error.message;
      throw error;
    }
  }

  // Execute a single task
  async executeTask(task, crew) {
    task.status = 'running';
    task.startTime = new Date();

    try {
      const agent = crew.agents.find(a => a.id.includes(task.assignedAgent));
      if (!agent) {
        throw new Error(`Agent ${task.assignedAgent} not found in crew`);
      }

      // Simulate task execution based on agent type
      const result = await this.simulateTaskExecution(task, agent);
      
      task.status = 'completed';
      task.result = result;
      task.endTime = new Date();
      
      return result;
    } catch (error) {
      task.status = 'failed';
      task.error = error.message;
      task.endTime = new Date();
      throw error;
    }
  }

  // Simulate task execution (replace with actual CrewAI integration)
  async simulateTaskExecution(task, agent) {
    // Simulate processing time
    await new Promise(resolve => setTimeout(resolve, 1000 + Math.random() * 2000));

    const results = {
      'documentation_agent': {
        contractAddresses: documentationService.xLayerDocs?.contracts || {},
        poolData: documentationService.okieFinanceDocs?.pools || [],
        tokenList: documentationService.okieFinanceDocs?.tokens || [],
        apiEndpoints: documentationService.xLayerDocs?.apis || {},
        networkConfig: documentationService.xLayerDocs?.network || {},
        gasSettings: documentationService.xLayerDocs?.gasSettings || {}
      },
      'strategy_agent': {
        strategy: {
          type: task.description.includes('scalping') ? 'scalping' : 
                task.description.includes('arbitrage') ? 'arbitrage' : 'memecoin',
          entryRules: this.generateEntryRules(task.description),
          exitRules: this.generateExitRules(task.description),
          riskParameters: {
            maxPositionSize: 0.1,
            stopLoss: 0.05,
            takeProfit: 0.02,
            maxSlippage: 0.5
          },
          tradingPairs: this.getRecommendedPairs(task.description)
        }
      },
      'execution_agent': {
        executionPipeline: {
          gasOptimization: true,
          slippageProtection: true,
          mevProtection: true,
          batchingEnabled: task.description.includes('arbitrage'),
          tradeExecutionService: await this.initializeTradeExecution()
        },
        estimatedGasCost: '0.002 ETH',
        executionTime: '2-5 seconds',
        supportedOperations: ['swap', 'arbitrage', 'batch_swap']
      },
      'risk_agent': {
        riskMonitoring: {
          enabled: true,
          checkInterval: 5000,
          alerts: ['high_slippage', 'unusual_volume', 'price_impact', 'gas_spike'],
          stopLossEnabled: true,
          positionLimits: {
            maxPerTrade: 1000,
            maxDaily: 10000,
            maxDrawdown: 0.1
          },
          riskMetrics: await this.calculateRiskMetrics()
        }
      }
    };

    return results[task.assignedAgent] || { status: 'completed', message: 'Task executed successfully' };
  }

  // Generate entry rules based on strategy type
  generateEntryRules(description) {
    if (description.includes('scalping')) {
      return ['Price volatility > 0.5%', 'Volume spike > 2x average', 'Spread < 0.1%'];
    } else if (description.includes('arbitrage')) {
      return ['Price difference > 0.3%', 'Sufficient liquidity', 'Gas cost < 50% profit'];
    } else if (description.includes('memecoin')) {
      return ['New token detected', 'Social sentiment > 70%', 'Liquidity > $10k'];
    }
    return ['RSI < 30', 'Volume > average', 'Price trend confirmed'];
  }

  // Generate exit rules based on strategy type
  generateExitRules(description) {
    if (description.includes('scalping')) {
      return ['Profit > 0.2%', 'Loss > 0.1%', 'Time > 5 minutes'];
    } else if (description.includes('arbitrage')) {
      return ['Arbitrage opportunity closed', 'Profit secured', 'Max execution time reached'];
    } else if (description.includes('memecoin')) {
      return ['Profit > 10%', 'Loss > 5%', 'Rug pull detected'];
    }
    return ['Profit > 2%', 'Loss > 1%', 'Time > 1 hour'];
  }

  // Get recommended trading pairs
  getRecommendedPairs(description) {
    const docs = documentationService.getCombinedDocs();
    const pools = docs.okieFinance?.pools || [];
    
    if (description.includes('arbitrage')) {
      return pools.filter(pool => parseFloat(pool.volume24h) > 100000);
    } else if (description.includes('scalping')) {
      return pools.filter(pool => parseFloat(pool.liquidity) > 500000);
    }
    
    return pools.slice(0, 3); // Top 3 pools by default
  }

  // Initialize trade execution service
  async initializeTradeExecution() {
    try {
      await tradeExecutionService.initialize();
      return {
        status: 'initialized',
        networkStatus: tradeExecutionService.getNetworkStatus(),
        capabilities: ['swap', 'arbitrage', 'gas_optimization']
      };
    } catch (error) {
      return {
        status: 'failed',
        error: error.message
      };
    }
  }

  // Calculate risk metrics
  async calculateRiskMetrics() {
    return {
      portfolioVar: Math.random() * 5, // 0-5% VaR
      sharpeRatio: 0.5 + Math.random() * 2, // 0.5-2.5 Sharpe
      maxDrawdown: Math.random() * 10, // 0-10% max drawdown
      volatility: Math.random() * 20, // 0-20% volatility
      lastUpdated: new Date()
    };
  }

  // Execute actual trade through crew
  async executeTradeViaCrew(crewId, tradeParams) {
    const crew = this.crews.get(crewId);
    if (!crew || crew.status !== 'completed') {
      throw new Error('Crew not ready for trade execution');
    }

    const executionAgent = crew.agents.find(agent => agent.role === 'Trade Execution Specialist');
    if (!executionAgent) {
      throw new Error('No execution agent available in crew');
    }

    try {
      // Execute trade using the trade execution service
      const result = await tradeExecutionService.executeSwap(tradeParams);
      
      // Log the trade in crew history
      crew.tradeHistory = crew.tradeHistory || [];
      crew.tradeHistory.push({
        timestamp: new Date(),
        params: tradeParams,
        result: result,
        agentId: executionAgent.id
      });

      return result;
    } catch (error) {
      console.error('Trade execution via crew failed:', error);
      throw error;
    }
  }

  // Sort tasks by dependencies
  sortTasksByDependencies(tasks) {
    const sorted = [];
    const visited = new Set();
    
    const visit = (task) => {
      if (visited.has(task.id)) return;
      
      // Visit dependencies first
      for (const depId of task.dependencies || []) {
        const depTask = tasks.find(t => t.id.includes(depId));
        if (depTask && !visited.has(depTask.id)) {
          visit(depTask);
        }
      }
      
      visited.add(task.id);
      sorted.push(task);
    };
    
    tasks.forEach(visit);
    return sorted;
  }

  // Get crew status
  getCrewStatus(crewId) {
    return this.crews.get(crewId);
  }

  // List all crews
  getAllCrews() {
    return Array.from(this.crews.values());
  }

  // Stop a running crew
  stopCrew(crewId) {
    const crew = this.crews.get(crewId);
    if (crew) {
      crew.status = 'stopped';
      crew.stoppedAt = new Date();
    }
    return crew;
  }
}

export default new CrewAIService();