# AgentFlow - CrewAI Powered Trading Platform

AgentFlow is an advanced AI-powered trading platform that integrates with X Layer blockchain and Okie Finance protocols through the CrewAI framework via Vistara's agent platform.

## 🚀 Features

### Core Functionality
- **AI Trading Agents**: Deploy sophisticated AI agents powered by CrewAI framework
- **Multi-Protocol Support**: Trade across X Layer and Okie Finance protocols
- **Real-time Execution**: Execute strategies in real-time with advanced risk management
- **Portfolio Management**: Monitor and manage multiple agents from a unified dashboard

### Vistara Integration
- **CrewAI Framework**: Leverage advanced AI agents through Vistara's platform
- **Agent Orchestration**: Deploy and manage complex multi-agent workflows
- **Real-time Monitoring**: Track agent executions and performance metrics
- **Strategy Execution**: Execute sophisticated trading strategies with AI assistance

### Supported Agent Types

#### 1. X Layer DeFi Agent
- **Purpose**: Specialized for X Layer blockchain operations
- **Capabilities**:
  - Cross-DEX arbitrage detection and execution
  - Real-time market analysis
  - Advanced risk management
  - Multi-strategy execution (scalping, momentum, arbitrage)
- **Tools**: Price monitoring, liquidity analysis, slippage calculation, trade execution

#### 2. Okie Finance Optimizer
- **Purpose**: Yield farming specialist for Okie Finance protocol
- **Capabilities**:
  - Yield optimization across multiple pools
  - Impermanent loss protection
  - Auto-compounding strategies
  - Portfolio rebalancing
- **Tools**: Pool analysis, yield calculation, liquidity provision, reward harvesting

#### 3. Multi-Protocol Agent
- **Purpose**: Advanced cross-protocol coordination
- **Capabilities**:
  - Cross-protocol arbitrage opportunities
  - Multi-chain strategy coordination
  - Portfolio optimization across protocols
  - Real-time opportunity scanning
- **Tools**: Protocol connectors, arbitrage calculators, strategy planners

## 🏗️ Architecture

### Frontend (React + Vite)
- **Components**: Modular React components for agent management
- **State Management**: React Context for global state
- **UI Framework**: Tailwind CSS with custom design system
- **Real-time Updates**: Live agent performance monitoring

### Backend Integration
- **Vistara API**: RESTful API integration for agent management
- **CrewAI Framework**: Advanced AI agent orchestration
- **Real-time Execution**: Server-sent events for live updates
- **Error Handling**: Comprehensive error handling and recovery

### Agent Architecture
```
┌─────────────────┐    ┌──────────────────┐    ┌─────────────────┐
│   Frontend UI   │───▶│   Vistara API    │───▶│  CrewAI Agents  │
└─────────────────┘    └──────────────────┘    └─────────────────┘
                                │                        │
                                ▼                        ▼
                       ┌──────────────────┐    ┌─────────────────┐
                       │  Agent Registry  │    │  Tool Registry  │
                       └──────────────────┘    └─────────────────┘
                                │                        │
                                ▼                        ▼
                       ┌──────────────────┐    ┌─────────────────┐
                       │   X Layer DEX    │    │ Okie Finance    │
                       └──────────────────┘    └─────────────────┘
```

## 🛠️ Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/vistara-apps/this-is-a-4458.git
   cd this-is-a-4458
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Run tests**
   ```bash
   npm test
   ```

## 🔧 Configuration

### Environment Variables
```env
VITE_VISTARA_API_URL=https://agents.vistara.dev
VITE_XLAYER_RPC_URL=https://rpc.xlayer.tech
VITE_OKIE_FINANCE_API=https://api.okie.finance
```

### Agent Configuration
Each agent type has specific configuration parameters:

#### X Layer Agent
```javascript
{
  role: "X Layer DeFi Trading Specialist",
  goal: "Execute optimal trades on X Layer blockchain",
  tools: ["xlayer_price_checker", "liquidity_analyzer", "trade_executor"],
  riskSettings: {
    maxSlippage: 5,
    maxImpermanentLoss: 3,
    gasLimit: 1000000
  }
}
```

## 📊 Usage

### 1. Connect Wallet
- Connect your Web3 wallet to access trading features
- Supported wallets: MetaMask, WalletConnect, Coinbase Wallet

### 2. Deploy Agents
- Choose from pre-configured agent templates
- Set capital allocation and risk parameters
- Deploy agents to start automated trading

### 3. Monitor Performance
- View real-time P&L and performance metrics
- Track individual trades and strategy execution
- Monitor risk levels and adjust parameters

### 4. Execute Strategies
- Use the strategy executor for manual interventions
- Configure parameters for specific trading strategies
- Monitor execution results and performance

## 🔐 Security Features

- **Risk Management**: Comprehensive risk controls and stop-loss mechanisms
- **Wallet Security**: Non-custodial architecture with user-controlled keys
- **API Security**: Secure communication with Vistara platform
- **Error Handling**: Graceful error handling and recovery mechanisms

## 🧪 Testing

The project includes comprehensive tests for:
- **Unit Tests**: Individual component and service testing
- **Integration Tests**: API integration and agent deployment testing
- **E2E Tests**: Complete user workflow testing

Run tests with:
```bash
npm test
npm run test:ui  # Interactive test UI
```

## 📈 Performance Metrics

### Agent Performance
- **Win Rate**: Percentage of profitable trades
- **Average Profit**: Average profit per trade
- **Risk Score**: Calculated risk assessment
- **Drawdown**: Maximum portfolio decline

### Platform Metrics
- **Execution Speed**: Average strategy execution time
- **Success Rate**: Percentage of successful agent deployments
- **Uptime**: Platform availability and reliability
- **API Response Time**: Average API response latency

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🔗 Links

- **Vistara Platform**: [https://agents.vistara.dev](https://agents.vistara.dev)
- **X Layer Documentation**: [https://docs.xlayer.tech](https://docs.xlayer.tech)
- **Okie Finance**: [https://okie.finance](https://okie.finance)
- **CrewAI Framework**: [https://github.com/joaomdmoura/crewAI](https://github.com/joaomdmoura/crewAI)

## 📞 Support

For support and questions:
- Create an issue in this repository
- Contact the development team
- Join our community Discord

---

**⚠️ Disclaimer**: This software is for educational and research purposes. Trading cryptocurrencies involves substantial risk of loss. Always do your own research and never invest more than you can afford to lose.