# AgentFlow - X Layer Trading Agents with CrewAI Integration

AgentFlow is a sophisticated AI trading platform that integrates with X Layer blockchain and Okie Finance protocols, powered by CrewAI framework and Vistara's agent ecosystem.

## 🚀 Features

### Core Features
- **AI Trading Agents**: Deploy and manage AI-powered trading agents
- **X Layer Integration**: Native support for X Layer blockchain
- **Okie Finance Compatibility**: Direct integration with Okie Finance protocols
- **Real-time Analytics**: Live performance monitoring and risk management
- **Multi-Agent Systems**: CrewAI-powered collaborative agent workflows

### CrewAI Integration
- **100+ Pre-built Agents**: Access to Vistara's extensive agent library
- **25+ Trading Tools**: Professional trading tools including Hyperliquid, IvishX, Z-API
- **Multi-Modal Support**: Text, image, and data processing capabilities
- **Real-time Execution**: Stream agent execution with live updates
- **Custom Workflows**: Create and deploy custom agent workflows

### Trading Capabilities
- **Market Analysis**: Real-time market data and technical analysis
- **Risk Management**: Automated risk assessment and position sizing
- **Trade Execution**: Direct trading on supported DEXs
- **Portfolio Management**: Multi-asset portfolio tracking and optimization

## 🏗️ Architecture

### Frontend Stack
- **React 18**: Modern React with hooks and context
- **Vite**: Fast build tool and development server
- **Tailwind CSS**: Utility-first CSS framework
- **Lucide React**: Beautiful icon library
- **Recharts**: Data visualization library

### Backend Integration
- **Vistara Agents API**: https://agents.vistara.dev/docs
- **X Layer RPC**: Blockchain interaction
- **Okie Finance API**: DeFi protocol integration
- **Hyperliquid DEX**: Professional trading interface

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

4. **Build for production**
   ```bash
   npm run build
   ```

## 📖 Usage

### 1. Agent Templates
- Browse pre-configured trading strategies
- Deploy agents with custom capital allocation
- Monitor performance metrics and risk scores

### 2. CrewAI Manager
- Access 100+ professional agents from Vistara
- Deploy multi-agent workflows for complex trading strategies
- Monitor execution logs and agent interactions

### 3. Trading Execution
- Execute trades directly on X Layer
- Use AI analysis tools for market insights
- Track execution history and performance

### 4. Dashboard
- Real-time portfolio monitoring
- Agent performance analytics
- Risk management tools

### 5. Profit Vault
- Track cumulative profits
- Analyze fee structures
- Monitor yield generation

## 🔧 Configuration

### Environment Variables
Create a `.env` file in the root directory:

```env
VITE_VISTARA_API_URL=https://agents.vistara.dev
VITE_X_LAYER_RPC_URL=https://rpc.xlayer.tech
VITE_OKIE_FINANCE_API=https://api.okie.finance
```

### Wallet Integration
The application supports:
- MetaMask
- WalletConnect
- X Layer native wallets

## 🤖 Available Agents

### Trading Agents
- **Real-Time Trading Agent**: Professional market analysis
- **IvishX Analyzer**: Technical analysis with EMA/Fib/RSI/MACD
- **Whale Activity Monitor**: Large transaction monitoring
- **Crypto Sentiment Analyzer**: Social media sentiment analysis

### Analysis Tools
- **Market Intelligence Agent**: Comprehensive market research
- **Risk Assessment Agent**: Portfolio risk evaluation
- **Technical Analysis Agent**: Multi-timeframe analysis
- **Arbitrage Hunter**: Cross-DEX opportunity detection

### Utility Agents
- **Linear Project Manager**: Development workflow automation
- **Reddit Business Intel**: Market research from social platforms
- **Telegram Intelligence**: Communication analysis
- **YouTube Analytics**: Content performance tracking

## 🔗 API Integration

### Vistara Agents API
```javascript
import vistaraAPI from './services/vistaraAPI';

// Get available agents
const agents = await vistaraAPI.getAgents();

// Execute agent task
const result = await vistaraAPI.callAgent(agentId, query, task);

// Create trading workflow
const workflow = await vistaraAPI.createTradingAgent(name, description, strategy, riskSettings);
```

### Trading Tools
```javascript
// Market analysis
const analysis = await vistaraAPI.getMarketAnalysis('BTC');

// Execute trade
const trade = await vistaraAPI.executeTrade('BTC', 'buy', 0.1, 45000, walletAddress);

// Technical analysis
const technicals = await vistaraAPI.getTechnicalAnalysis('ethereum', 30);
```

## 🛡️ Security

### Best Practices
- Never store private keys in the application
- Use hardware wallets for large amounts
- Enable transaction confirmations
- Monitor agent permissions regularly

### Risk Management
- Set maximum position sizes
- Configure stop-loss parameters
- Enable emergency stops
- Regular performance reviews

## 🔄 Continuous Integration

### GitHub Actions
- Automated testing on pull requests
- Deployment to staging environments
- Security vulnerability scanning
- Code quality checks

### Linear Integration
- Automatic issue creation from PRs
- Project management integration
- Development workflow tracking

## 📊 Performance Metrics

### Agent Performance
- Win rate tracking
- Average profit per trade
- Maximum drawdown monitoring
- Risk-adjusted returns

### System Performance
- API response times
- Transaction success rates
- Agent execution efficiency
- Error rate monitoring

## 🚨 Troubleshooting

### Common Issues

1. **Wallet Connection Failed**
   - Ensure wallet is unlocked
   - Check network configuration
   - Verify X Layer network is added

2. **Agent Execution Timeout**
   - Check internet connection
   - Verify API endpoints
   - Review agent parameters

3. **Trade Execution Failed**
   - Confirm sufficient balance
   - Check slippage settings
   - Verify contract addresses

### Support Resources
- [Vistara Documentation](https://agents.vistara.dev/docs)
- [X Layer Documentation](https://xlayer.tech/docs)
- [Okie Finance Documentation](https://docs.okie.finance)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

### Development Guidelines
- Follow React best practices
- Use TypeScript for new components
- Add proper error handling
- Include comprehensive tests
- Update documentation

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **Vistara Team**: For the comprehensive agents API
- **X Layer**: For blockchain infrastructure
- **Okie Finance**: For DeFi protocol integration
- **CrewAI**: For multi-agent framework inspiration

## 📞 Contact

- **Project Repository**: [GitHub](https://github.com/vistara-apps/this-is-a-4458)
- **Vistara Agents**: [agents.vistara.dev](https://agents.vistara.dev)
- **X Layer**: [xlayer.tech](https://xlayer.tech)
- **Okie Finance**: [okie.finance](https://okie.finance)

---

Built with ❤️ by the Vistara team for the future of AI-powered trading.