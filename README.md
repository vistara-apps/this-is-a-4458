# AgentFlow - CrewAI Trading Agents

AgentFlow is a sophisticated AI-powered trading platform that integrates X Layer blockchain documentation and Okie Finance protocols with CrewAI framework for autonomous trading agent orchestration.

## 🚀 Features

### Core Functionality
- **Agent Templates**: Pre-built trading strategies (Scalping, Arbitrage, Memecoin Sniper)
- **CrewAI Integration**: Multi-agent crews that collaborate on trading tasks
- **Documentation Integration**: Real-time X Layer and Okie Finance documentation parsing
- **Trade Execution**: Automated trade execution with gas optimization and slippage protection
- **Risk Management**: Real-time risk monitoring and position management
- **Dashboard**: Comprehensive monitoring and analytics

### CrewAI Framework Integration
- **Documentation Agent**: Analyzes X Layer and Okie Finance docs for trading parameters
- **Strategy Agent**: Designs and optimizes trading strategies based on market conditions
- **Execution Agent**: Handles trade execution with MEV protection and gas optimization
- **Risk Management Agent**: Monitors positions and manages risk in real-time

### X Layer & Okie Finance Integration
- **Network Configuration**: Automatic X Layer network setup (Chain ID: 196)
- **Contract Integration**: Smart contract addresses for routers, factories, and tokens
- **Pool Data**: Real-time liquidity pool information from Okie Finance
- **Token Support**: USDC, WETH, OKB and other X Layer tokens

## 🏗️ Architecture

### Services Layer
```
src/services/
├── documentationService.js    # X Layer & Okie Finance docs integration
├── crewAIService.js          # CrewAI agent orchestration
└── tradeExecutionService.js  # Trade execution and blockchain interaction
```

### Components Layer
```
src/components/
├── AgentTemplates.jsx        # Trading strategy templates
├── CrewAIAgents.jsx         # CrewAI crew management interface
├── Dashboard.jsx            # Trading dashboard and monitoring
└── ...
```

### Context Layer
```
src/context/
└── AgentContext.jsx         # Global state management with CrewAI integration
```

## 🛠️ Installation & Setup

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd agentflow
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

## 📚 Usage

### Creating a CrewAI Trading Crew

1. Navigate to the "CrewAI Agents" tab
2. Click "Create Crew"
3. Select a strategy type (Arbitrage, Scalping, Memecoin, Yield Farming)
4. Name your crew and click "Create Crew"

The system will automatically:
- Initialize documentation agents to parse X Layer and Okie Finance docs
- Create strategy agents to design trading logic
- Setup execution agents for trade automation
- Configure risk management agents for monitoring

### Agent Capabilities

#### Documentation Agent
- Parses X Layer network configuration
- Extracts Okie Finance pool data
- Identifies available trading pairs
- Validates contract addresses and API endpoints

#### Strategy Agent
- Analyzes market conditions
- Generates entry/exit rules based on strategy type
- Calculates risk parameters
- Recommends optimal trading pairs

#### Execution Agent
- Executes swaps with slippage protection
- Optimizes gas costs
- Handles arbitrage opportunities
- Provides MEV protection

#### Risk Management Agent
- Monitors position sizes and P&L
- Calculates Value at Risk (VaR)
- Triggers stop-loss orders
- Alerts on unusual market conditions

### Trading Strategies

#### Arbitrage
- Cross-DEX price difference exploitation
- Multi-pool scanning
- Flash loan integration
- Automatic profit compounding

#### Scalping
- High-frequency micro-trades
- Sub-second execution
- Tight spread targeting
- Market making capabilities

#### Memecoin Sniper
- Early token detection
- Social sentiment analysis
- Rug pull protection
- Quick exit mechanisms

## 🔧 Configuration

### Network Settings
```javascript
// X Layer Mainnet Configuration
{
  chainId: 196,
  name: 'X Layer Mainnet',
  rpcUrl: 'https://rpc.xlayer.tech',
  explorerUrl: 'https://www.oklink.com/xlayer'
}
```

### Contract Addresses
```javascript
{
  router: '0x2626664c2603336E57B271c5C0b26F421741e481',
  factory: '0xcA143Ce32Fe78f1f7019d7d551a6402fC5350c73',
  weth: '0x5A77f1443D16ee5761d310e38b62f77f726bC71c'
}
```

### Risk Parameters
```javascript
{
  maxSlippage: 5,        // Maximum slippage tolerance (%)
  maxDrawdown: 10,       // Maximum portfolio drawdown (%)
  stopLoss: 5,           // Stop loss threshold (%)
  positionSize: 0.1      // Maximum position size (% of portfolio)
}
```

## 🧪 Testing

Run the test suite:
```bash
npm test
```

Run tests in CI mode:
```bash
npm run test:run
```

### Test Coverage
- Documentation service integration
- CrewAI agent orchestration
- Trade execution simulation
- Risk management calculations
- End-to-end workflow testing

## 📊 Monitoring & Analytics

### Dashboard Metrics
- Active agents count
- Total capital deployed
- Portfolio P&L
- Trade execution statistics
- Risk metrics (VaR, Sharpe ratio, volatility)

### Real-time Updates
- Live trade execution
- Position monitoring
- Risk alerts
- Gas price tracking
- Market condition changes

## 🔐 Security Features

### Trade Execution Security
- Transaction simulation before execution
- Slippage protection
- MEV (Maximal Extractable Value) protection
- Gas optimization
- Fallback mechanisms

### Risk Management
- Position size limits
- Stop-loss automation
- Drawdown monitoring
- Anomaly detection
- Emergency stops

## 🤖 CrewAI Integration Details

### Agent Communication
Agents within a crew communicate through a structured task system:
1. Documentation agent provides market data
2. Strategy agent creates trading rules
3. Execution agent implements trades
4. Risk agent monitors and adjusts

### Task Dependencies
Tasks are executed in dependency order:
```
Documentation Analysis → Strategy Design → Execution Setup → Risk Monitoring
```

### Crew Lifecycle
1. **Creation**: Agents are instantiated with specific roles
2. **Initialization**: Documentation is loaded and parsed
3. **Execution**: Tasks are run in dependency order
4. **Monitoring**: Continuous operation with real-time updates
5. **Completion**: Results are aggregated and stored

## 🚧 Future Enhancements

- [ ] Advanced ML-based strategy optimization
- [ ] Cross-chain arbitrage capabilities
- [ ] Social trading features
- [ ] Advanced risk modeling
- [ ] Backtesting framework
- [ ] Mobile application
- [ ] API for external integrations

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests for new functionality
5. Submit a pull request

## 📞 Support

For support and questions:
- Create an issue in the GitHub repository
- Check the documentation
- Review existing issues and discussions

---

Built with ❤️ using React, CrewAI, X Layer, and Okie Finance protocols.