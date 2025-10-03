import vistaraApi from './vistaraApi.js';

// X Layer Trading Agent Configuration
export const XLAYER_TRADING_AGENT = {
  name: "X Layer DeFi Trading Agent",
  description: "Specialized agent for X Layer blockchain trading operations",
  arguments: ["token_pair", "amount", "slippage_tolerance", "strategy_type"],
  agents: {
    "xlayer_trader": {
      role: "X Layer DeFi Trading Specialist",
      goal: "Execute optimal trades on X Layer blockchain with minimal slippage and maximum profit",
      backstory: "You are an expert DeFi trader specialized in X Layer blockchain operations. You understand liquidity pools, AMM mechanics, and can execute complex trading strategies while managing risk effectively.",
      agent_tools: [
        "xlayer_price_checker",
        "liquidity_analyzer", 
        "slippage_calculator",
        "trade_executor",
        "risk_manager"
      ]
    },
    "risk_analyst": {
      role: "Risk Management Analyst",
      goal: "Monitor and mitigate trading risks in real-time",
      backstory: "You are a risk management expert who continuously monitors market conditions, calculates potential losses, and implements protective measures to safeguard trading capital.",
      agent_tools: [
        "risk_calculator",
        "market_monitor",
        "stop_loss_manager",
        "portfolio_analyzer"
      ]
    }
  },
  tasks: {
    "analyze_market": {
      description: "Analyze current market conditions on X Layer for the specified token pair",
      expected_output: "Market analysis report including price trends, liquidity, and trading opportunities",
      agent: "xlayer_trader",
      context: []
    },
    "calculate_risk": {
      description: "Calculate risk metrics and determine optimal position sizing",
      expected_output: "Risk assessment with recommended position size and stop-loss levels",
      agent: "risk_analyst",
      context: ["analyze_market"]
    },
    "execute_trade": {
      description: "Execute the trading strategy based on market analysis and risk assessment",
      expected_output: "Trade execution report with transaction details and performance metrics",
      agent: "xlayer_trader",
      context: ["analyze_market", "calculate_risk"]
    }
  }
};

// Okie Finance Agent Configuration
export const OKIE_FINANCE_AGENT = {
  name: "Okie Finance Yield Optimizer",
  description: "Specialized agent for Okie Finance yield farming and liquidity provision",
  arguments: ["pool_address", "deposit_amount", "strategy", "duration"],
  agents: {
    "yield_farmer": {
      role: "Okie Finance Yield Farming Specialist",
      goal: "Maximize yield returns through optimal liquidity provision and farming strategies on Okie Finance",
      backstory: "You are an expert in yield farming strategies, particularly on Okie Finance. You understand pool dynamics, reward mechanisms, and can optimize returns while managing impermanent loss.",
      agent_tools: [
        "okie_pool_analyzer",
        "yield_calculator",
        "impermanent_loss_calculator",
        "liquidity_provider",
        "reward_harvester"
      ]
    },
    "portfolio_optimizer": {
      role: "DeFi Portfolio Optimization Specialist", 
      goal: "Optimize portfolio allocation across different Okie Finance pools for maximum risk-adjusted returns",
      backstory: "You are a portfolio optimization expert who analyzes multiple yield farming opportunities and creates balanced strategies that maximize returns while minimizing risks.",
      agent_tools: [
        "portfolio_analyzer",
        "allocation_optimizer",
        "rebalancer",
        "performance_tracker"
      ]
    }
  },
  tasks: {
    "analyze_pools": {
      description: "Analyze available Okie Finance pools and their current yield opportunities",
      expected_output: "Comprehensive analysis of pool APYs, risks, and liquidity levels",
      agent: "yield_farmer",
      context: []
    },
    "optimize_allocation": {
      description: "Determine optimal allocation strategy across multiple pools",
      expected_output: "Portfolio allocation recommendations with expected returns and risk metrics",
      agent: "portfolio_optimizer", 
      context: ["analyze_pools"]
    },
    "execute_strategy": {
      description: "Execute the yield farming strategy by providing liquidity to selected pools",
      expected_output: "Strategy execution report with transaction details and projected returns",
      agent: "yield_farmer",
      context: ["analyze_pools", "optimize_allocation"]
    }
  }
};

// Combined Multi-Protocol Agent
export const MULTI_PROTOCOL_AGENT = {
  name: "Multi-Protocol DeFi Agent",
  description: "Advanced agent that operates across X Layer and Okie Finance for arbitrage and cross-protocol strategies",
  arguments: ["protocols", "strategy_type", "capital_amount", "risk_level"],
  agents: {
    "arbitrage_hunter": {
      role: "Cross-Protocol Arbitrage Specialist",
      goal: "Identify and execute profitable arbitrage opportunities between X Layer and Okie Finance",
      backstory: "You are an expert arbitrage trader who monitors price differences across multiple DeFi protocols and executes profitable trades with minimal risk.",
      agent_tools: [
        "price_monitor",
        "arbitrage_calculator", 
        "cross_chain_executor",
        "profit_optimizer",
        "gas_optimizer"
      ]
    },
    "strategy_coordinator": {
      role: "Multi-Protocol Strategy Coordinator",
      goal: "Coordinate complex strategies across multiple protocols for optimal capital efficiency",
      backstory: "You are a DeFi strategy expert who designs and coordinates sophisticated trading and yield strategies across multiple protocols simultaneously.",
      agent_tools: [
        "strategy_planner",
        "protocol_connector",
        "capital_allocator",
        "performance_monitor"
      ]
    }
  },
  tasks: {
    "scan_opportunities": {
      description: "Scan for arbitrage and yield opportunities across X Layer and Okie Finance",
      expected_output: "List of profitable opportunities with expected returns and execution requirements",
      agent: "arbitrage_hunter",
      context: []
    },
    "plan_strategy": {
      description: "Plan optimal multi-protocol strategy based on available opportunities",
      expected_output: "Detailed strategy plan with execution steps and risk management measures",
      agent: "strategy_coordinator",
      context: ["scan_opportunities"]
    },
    "execute_multi_protocol": {
      description: "Execute the multi-protocol strategy across both platforms",
      expected_output: "Execution report with performance metrics and profit/loss analysis",
      agent: "arbitrage_hunter",
      context: ["scan_opportunities", "plan_strategy"]
    }
  }
};

class TradingAgentService {
  constructor() {
    this.deployedAgents = new Map();
  }

  async deployXLayerAgent() {
    try {
      const result = await vistaraApi.saveAgent(XLAYER_TRADING_AGENT);
      this.deployedAgents.set('xlayer', result);
      return result;
    } catch (error) {
      console.error('Error deploying X Layer agent:', error);
      throw error;
    }
  }

  async deployOkieFinanceAgent() {
    try {
      const result = await vistaraApi.saveAgent(OKIE_FINANCE_AGENT);
      this.deployedAgents.set('okie', result);
      return result;
    } catch (error) {
      console.error('Error deploying Okie Finance agent:', error);
      throw error;
    }
  }

  async deployMultiProtocolAgent() {
    try {
      const result = await vistaraApi.saveAgent(MULTI_PROTOCOL_AGENT);
      this.deployedAgents.set('multi', result);
      return result;
    } catch (error) {
      console.error('Error deploying Multi-Protocol agent:', error);
      throw error;
    }
  }

  async executeXLayerTrade(tokenPair, amount, slippageTolerance, strategyType) {
    const agentId = this.deployedAgents.get('xlayer')?.id;
    if (!agentId) {
      throw new Error('X Layer agent not deployed');
    }

    const query = `Execute ${strategyType} trade for ${tokenPair} with ${amount} tokens and ${slippageTolerance}% slippage tolerance`;
    const context = {
      token_pair: tokenPair,
      amount: amount,
      slippage_tolerance: slippageTolerance,
      strategy_type: strategyType
    };

    return await vistaraApi.callAgent(agentId, query, context);
  }

  async executeOkieStrategy(poolAddress, depositAmount, strategy, duration) {
    const agentId = this.deployedAgents.get('okie')?.id;
    if (!agentId) {
      throw new Error('Okie Finance agent not deployed');
    }

    const query = `Execute ${strategy} strategy on pool ${poolAddress} with ${depositAmount} deposit for ${duration}`;
    const context = {
      pool_address: poolAddress,
      deposit_amount: depositAmount,
      strategy: strategy,
      duration: duration
    };

    return await vistaraApi.callAgent(agentId, query, context);
  }

  async executeMultiProtocolStrategy(protocols, strategyType, capitalAmount, riskLevel) {
    const agentId = this.deployedAgents.get('multi')?.id;
    if (!agentId) {
      throw new Error('Multi-Protocol agent not deployed');
    }

    const query = `Execute ${strategyType} strategy across ${protocols.join(', ')} with ${capitalAmount} capital at ${riskLevel} risk level`;
    const context = {
      protocols: protocols,
      strategy_type: strategyType,
      capital_amount: capitalAmount,
      risk_level: riskLevel
    };

    return await vistaraApi.callAgent(agentId, query, context);
  }

  async getAgentStatus(agentType) {
    return this.deployedAgents.get(agentType);
  }

  async getAllDeployedAgents() {
    return Array.from(this.deployedAgents.entries()).map(([type, agent]) => ({
      type,
      ...agent
    }));
  }
}

export default new TradingAgentService();