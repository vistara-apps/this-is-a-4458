import axios from 'axios';

const VISTARA_API_BASE = 'https://agents.vistara.dev';

class VistaraAPI {
  constructor() {
    this.client = axios.create({
      baseURL: VISTARA_API_BASE,
      headers: {
        'Content-Type': 'application/json',
      },
      timeout: 30000, // 30 seconds timeout
    });
  }

  // Get list of available agents
  async getAgents() {
    try {
      const response = await this.client.get('/agent_list');
      return response.data;
    } catch (error) {
      console.error('Error fetching agents:', error);
      throw new Error('Failed to fetch agents');
    }
  }

  // Get list of available tools
  async getTools() {
    try {
      const response = await this.client.get('/tool_list');
      return response.data;
    } catch (error) {
      console.error('Error fetching tools:', error);
      throw new Error('Failed to fetch tools');
    }
  }

  // Search for specific agents
  async searchAgents(query) {
    try {
      const response = await this.client.get('/agent_search', {
        params: { query }
      });
      return response.data;
    } catch (error) {
      console.error('Error searching agents:', error);
      throw new Error('Failed to search agents');
    }
  }

  // Create a chat session with an agent
  async createChatSession(agentId, title = null) {
    try {
      const response = await this.client.post('/chat/session', {
        agent_id: agentId,
        title: title
      });
      return response.data;
    } catch (error) {
      console.error('Error creating chat session:', error);
      throw new Error('Failed to create chat session');
    }
  }

  // Send message to agent
  async sendMessage(sessionId, content, context = null) {
    try {
      const response = await this.client.post(`/chat/session/${sessionId}/message`, {
        content,
        context
      });
      return response.data;
    } catch (error) {
      console.error('Error sending message:', error);
      throw new Error('Failed to send message');
    }
  }

  // Call agent directly
  async callAgent(agentId, query, task = null, context = null) {
    try {
      const response = await this.client.post('/agent_call', {
        query,
        task,
        context
      }, {
        params: { agent_id: agentId }
      });
      return response.data;
    } catch (error) {
      console.error('Error calling agent:', error);
      throw new Error('Failed to call agent');
    }
  }

  // Call tool directly
  async callTool(toolId, arguments_) {
    try {
      const response = await this.client.post('/tool_call', {
        tool_id: toolId,
        arguments: arguments_
      });
      return response.data;
    } catch (error) {
      console.error('Error calling tool:', error);
      throw new Error('Failed to call tool');
    }
  }

  // Save a new agent workflow
  async saveAgent(workflow) {
    try {
      const response = await this.client.post('/save_agent', workflow);
      return response.data;
    } catch (error) {
      console.error('Error saving agent:', error);
      throw new Error('Failed to save agent');
    }
  }

  // Stream agent execution
  async streamAgent(agentId, query = '') {
    try {
      const response = await this.client.get(`/stream/${agentId}`, {
        params: { query },
        responseType: 'stream'
      });
      return response.data;
    } catch (error) {
      console.error('Error streaming agent:', error);
      throw new Error('Failed to stream agent');
    }
  }

  // Get comprehensive market analysis using Hyperliquid tools
  async getMarketAnalysis(symbol) {
    try {
      // Use the HyperliquidComprehensiveAnalysis tool
      const response = await this.callTool('f8d29e81-52fd-5012-94ee-ae618ed03237', {
        symbol: symbol.toUpperCase(),
        include_technical: true,
        include_market_data: true
      });
      return response;
    } catch (error) {
      console.error('Error getting market analysis:', error);
      throw new Error('Failed to get market analysis');
    }
  }

  // Execute trading using Hyperliquid
  async executeTrade(symbol, side, size, price, userAddress, builderFeeBps = 5) {
    try {
      const response = await this.callTool('8713fd6d-ff9a-5f98-b686-a466dbaab213', {
        symbol: symbol.toUpperCase(),
        side,
        size,
        price,
        user_address: userAddress,
        builder_fee_bps: builderFeeBps
      });
      return response;
    } catch (error) {
      console.error('Error executing trade:', error);
      throw new Error('Failed to execute trade');
    }
  }

  // Get Solana token analysis
  async getSolanaTokenAnalysis(tokenAddress) {
    try {
      const [fundamentals, technicals, info] = await Promise.all([
        this.callTool('0f0d445a-5b59-56eb-83a7-ae8fd1843ab3', { token_address: tokenAddress }),
        this.callTool('f9369884-9cfe-53b5-b153-45998e21031e', { token_address: tokenAddress }),
        this.callTool('272baec4-bb44-5fa2-b4be-7b88c971da26', { token_address: tokenAddress })
      ]);
      
      return {
        fundamentals,
        technicals,
        info
      };
    } catch (error) {
      console.error('Error getting Solana token analysis:', error);
      throw new Error('Failed to get Solana token analysis');
    }
  }

  // Get technical analysis using IvishX
  async getTechnicalAnalysis(symbol, days = 30) {
    try {
      const response = await this.callTool('e566a1f1-e990-54e0-9b7d-72dd60f3540b', {
        symbol: symbol.toLowerCase(),
        days
      });
      return response;
    } catch (error) {
      console.error('Error getting technical analysis:', error);
      throw new Error('Failed to get technical analysis');
    }
  }

  // Create a trading agent workflow
  async createTradingAgent(name, description, strategy, riskSettings) {
    const workflow = {
      name,
      description,
      arguments: ['symbol', 'capital', 'risk_level'],
      agents: {
        market_analyst: {
          role: 'Market Analyst',
          goal: 'Analyze market conditions and identify trading opportunities',
          backstory: 'Expert in technical analysis with deep understanding of crypto markets',
          agent_tools: ['HyperliquidComprehensiveAnalysis', 'IvishXAnalyze', 'ZApiTechnicalAnalysis']
        },
        risk_manager: {
          role: 'Risk Manager',
          goal: 'Ensure trades comply with risk management parameters',
          backstory: 'Conservative risk manager focused on capital preservation',
          agent_tools: ['HyperliquidMarketData']
        },
        trade_executor: {
          role: 'Trade Executor',
          goal: 'Execute trades based on analysis and risk approval',
          backstory: 'Experienced trader with focus on optimal execution',
          agent_tools: ['HyperliquidTrading', 'HyperliquidBuilderFee']
        }
      },
      tasks: {
        analyze_market: {
          description: `Analyze ${strategy} opportunities for the given symbol`,
          expected_output: 'Detailed market analysis with entry/exit signals',
          agent: 'market_analyst',
          context: []
        },
        assess_risk: {
          description: 'Evaluate risk parameters and position sizing',
          expected_output: 'Risk assessment with recommended position size',
          agent: 'risk_manager',
          context: ['analyze_market']
        },
        execute_trade: {
          description: 'Execute the trade if risk parameters are met',
          expected_output: 'Trade execution result with confirmation',
          agent: 'trade_executor',
          context: ['analyze_market', 'assess_risk']
        }
      }
    };

    return await this.saveAgent(workflow);
  }
}

export default new VistaraAPI();