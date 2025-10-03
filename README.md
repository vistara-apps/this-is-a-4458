# AgentFlow - CrewAI-Powered Trading Agents

AgentFlow is a sophisticated trading platform that integrates CrewAI framework for autonomous trading agents with real-time documentation monitoring for X Layer and Okie Finance protocols.

## 🚀 Features

### CrewAI Integration
- **Multi-Agent System**: Deploy autonomous trading agents powered by CrewAI framework
- **Specialized Roles**: Each agent crew includes Documentation Analyst, Trading Strategy Analyst, Risk Manager, and Trade Executor
- **Autonomous Decision Making**: Agents collaborate to analyze market conditions and execute optimal trades
- **Real-time Coordination**: Agents work together to monitor documentation changes and adapt trading strategies

### Documentation Monitoring
- **X Layer Integration**: Real-time monitoring of X Layer documentation and API changes
- **Okie Finance Integration**: Continuous tracking of Okie Finance protocol updates
- **Change Detection**: Automatic detection of documentation updates, API changes, and new features
- **Status Dashboard**: Visual monitoring of documentation health and API response times

### Trading Capabilities
- **Multiple Strategies**: Support for scalping, arbitrage, and memecoin trading strategies
- **Risk Management**: Built-in risk assessment and position sizing
- **Gas Optimization**: Intelligent gas price monitoring and optimization
- **MEV Protection**: Advanced protection against maximum extractable value attacks

### Advanced Features
- **Real-time Dashboard**: Comprehensive monitoring of all active agents and their performance
- **Profit Vault**: Centralized profit tracking and management
- **Risk Meters**: Visual risk monitoring with customizable thresholds
- **Trade History**: Detailed logging of all executed trades with performance analytics

## 🏗️ Architecture

### CrewAI Framework Integration

The application uses CrewAI to orchestrate multiple specialized agents:

```javascript
// Agent Roles
- Documentation Analyst: Monitors X Layer and Okie Finance docs
- Trading Strategy Analyst: Analyzes market conditions
- Risk Manager: Manages trading risks and position sizing
- Trade Executor: Executes trades with optimal parameters
```

### Documentation Monitoring System

```javascript
// Monitored Sources
X Layer:
- https://docs.xlayer.tech/
- Bridge API documentation
- JSON-RPC API reference
- Smart contract documentation

Okie Finance:
- https://docs.okie.finance/
- Protocol overview
- API reference
- Developer documentation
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

3. **Set up environment variables**
   ```bash
   # Create .env file
   REACT_APP_CREWAI_API_URL=http://localhost:8000
   ```

4. **Start the development server**
   ```bash
   npm run dev
   ```

## 🧪 Testing

Run the test suite to ensure all components are working correctly:

```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Run tests with coverage
npm test -- --coverage
```

### Test Coverage

The application includes comprehensive tests for:
- CrewAI service integration
- Documentation monitoring functionality
- Agent lifecycle management
- Market analysis and trade execution
- React component rendering and interactions

## 📊 Usage

### 1. Connect Your Wallet
Connect your Web3 wallet to start deploying and managing trading agents.

### 2. Deploy CrewAI Agents
Navigate to the "CrewAI Agents" tab and deploy your first autonomous trading agent:
- Choose trading strategy (Conservative, Balanced, Aggressive)
- Set initial capital allocation
- Configure risk parameters
- Enable documentation monitoring

### 3. Monitor Documentation
Use the "Doc Monitor" tab to track real-time changes in:
- X Layer protocol documentation
- Okie Finance API updates
- Smart contract deployments
- Fee structure changes

### 4. Track Performance
Monitor your agents' performance through:
- Real-time P&L tracking
- Trade execution metrics
- Risk assessment dashboards
- Success rate analytics

## 🔧 Configuration

### Agent Configuration Options

```javascript
{
  name: 'My Trading Agent',
  strategy: 'balanced', // conservative, balanced, aggressive
  capital: 1000,
  riskLevel: 'medium', // low, medium, high
  executionInterval: 30000, // milliseconds
  enableDocMonitoring: true,
  maxSlippage: 5, // percentage
  gasLimit: 1000000
}
```

### Documentation Monitoring Settings

The system automatically monitors documentation sources every 5 minutes. You can trigger manual checks using the "Check Now" button in the Documentation Monitor.

## 🚨 Risk Management

### Built-in Safety Features
- **Position Sizing**: Automatic position sizing based on risk tolerance
- **Slippage Protection**: Configurable maximum slippage limits
- **Gas Optimization**: Intelligent gas price monitoring
- **Stop Loss**: Automatic stop-loss triggers
- **Documentation-Based Halts**: Trading pauses when critical documentation changes are detected

### Risk Levels
- **Low Risk**: Conservative position sizing, tight stop-losses
- **Medium Risk**: Balanced approach with moderate position sizes
- **High Risk**: Aggressive strategies with larger position sizes

## 🔌 API Integration

### CrewAI Framework
The application integrates with CrewAI for:
- Agent orchestration and task management
- Multi-agent collaboration
- Autonomous decision making
- Real-time strategy adaptation

### X Layer Integration
- Bridge API monitoring
- JSON-RPC endpoint tracking
- Smart contract interaction
- Gas price optimization

### Okie Finance Integration
- Protocol API monitoring
- Liquidity pool tracking
- Fee structure updates
- Trading pair management

## 📈 Performance Metrics

### Agent Performance Tracking
- Total trades executed
- Success rate percentage
- Average profit per trade
- Total profit/loss
- Average execution time
- Gas costs optimization

### Documentation Monitoring Metrics
- API response times
- Documentation update frequency
- Change detection accuracy
- System uptime monitoring

## 🛡️ Security

### Best Practices
- Wallet connection security
- Private key protection
- API endpoint validation
- Rate limiting implementation
- Error handling and recovery

### Risk Mitigation
- Multi-signature wallet support
- Transaction simulation
- Slippage protection
- MEV protection mechanisms

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Development Guidelines
- Follow existing code patterns
- Write comprehensive tests
- Update documentation
- Ensure all tests pass
- Follow security best practices

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

For support and questions:
- Create an issue in the GitHub repository
- Check the documentation for common solutions
- Review the test files for usage examples

## 🔮 Roadmap

### Upcoming Features
- Advanced machine learning integration
- Multi-chain support expansion
- Enhanced risk management algorithms
- Social trading features
- Mobile application
- Advanced analytics dashboard

### CrewAI Enhancements
- Custom agent role creation
- Advanced task orchestration
- Machine learning model integration
- Predictive analytics capabilities

---

**Note**: This is a sophisticated trading platform that involves financial risk. Always test thoroughly in a development environment and understand the risks before deploying with real funds.