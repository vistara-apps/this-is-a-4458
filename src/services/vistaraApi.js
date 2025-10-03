import axios from 'axios';

const VISTARA_API_BASE = 'https://agents.vistara.dev';

class VistaraApiService {
  constructor() {
    this.api = axios.create({
      baseURL: VISTARA_API_BASE,
      headers: {
        'Content-Type': 'application/json',
      },
    });
  }

  // Agent Management
  async getAgentList() {
    try {
      const response = await this.api.get('/agent_list');
      return response.data;
    } catch (error) {
      console.error('Error fetching agent list:', error);
      throw error;
    }
  }

  async searchAgents(query = '') {
    try {
      const response = await this.api.get('/agent_search', {
        params: { query }
      });
      return response.data;
    } catch (error) {
      console.error('Error searching agents:', error);
      throw error;
    }
  }

  async callAgent(agentId, query, context = null, task = null) {
    try {
      const response = await this.api.post(`/agent_call?agent_id=${agentId}`, {
        query,
        task,
        context
      });
      return response.data;
    } catch (error) {
      console.error('Error calling agent:', error);
      throw error;
    }
  }

  // Tool Management
  async getToolList() {
    try {
      const response = await this.api.get('/tool_list');
      return response.data;
    } catch (error) {
      console.error('Error fetching tool list:', error);
      throw error;
    }
  }

  async searchTools(query) {
    try {
      const response = await this.api.get('/tool_search', {
        params: { query }
      });
      return response.data;
    } catch (error) {
      console.error('Error searching tools:', error);
      throw error;
    }
  }

  async callTool(toolId, arguments_) {
    try {
      const response = await this.api.post('/tool_call', {
        tool_id: toolId,
        arguments: arguments_
      });
      return response.data;
    } catch (error) {
      console.error('Error calling tool:', error);
      throw error;
    }
  }

  // Workflow Management
  async saveAgent(workflowData) {
    try {
      const response = await this.api.post('/save_agent', workflowData);
      return response.data;
    } catch (error) {
      console.error('Error saving agent:', error);
      throw error;
    }
  }

  async createWorkflow(useCase, query) {
    try {
      const response = await this.api.post('/create_workflow', null, {
        params: { use_case: useCase, query }
      });
      return response.data;
    } catch (error) {
      console.error('Error creating workflow:', error);
      throw error;
    }
  }

  // Execution Management
  async getExecutions(limit = 50, offset = 0) {
    try {
      const response = await this.api.get('/executions', {
        params: { limit, offset }
      });
      return response.data;
    } catch (error) {
      console.error('Error fetching executions:', error);
      throw error;
    }
  }

  async getExecution(executionId) {
    try {
      const response = await this.api.get(`/executions/${executionId}`);
      return response.data;
    } catch (error) {
      console.error('Error fetching execution:', error);
      throw error;
    }
  }

  // Chat Management
  async createChatSession(agentId, title = null) {
    try {
      const response = await this.api.post('/chat/session', {
        agent_id: agentId,
        title
      });
      return response.data;
    } catch (error) {
      console.error('Error creating chat session:', error);
      throw error;
    }
  }

  async sendMessage(sessionId, content, context = null) {
    try {
      const response = await this.api.post(`/chat/session/${sessionId}/message`, {
        content,
        context
      });
      return response.data;
    } catch (error) {
      console.error('Error sending message:', error);
      throw error;
    }
  }

  async getChatHistory(sessionId) {
    try {
      const response = await this.api.get(`/chat/session/${sessionId}/history`);
      return response.data;
    } catch (error) {
      console.error('Error fetching chat history:', error);
      throw error;
    }
  }

  // Streaming
  async streamAgent(agentId, query = '') {
    try {
      const response = await this.api.get(`/stream/${agentId}`, {
        params: { query },
        responseType: 'stream'
      });
      return response.data;
    } catch (error) {
      console.error('Error streaming agent:', error);
      throw error;
    }
  }

  // Health Check
  async healthCheck() {
    try {
      const response = await this.api.get('/health');
      return response.data;
    } catch (error) {
      console.error('Error checking health:', error);
      throw error;
    }
  }
}

export default new VistaraApiService();