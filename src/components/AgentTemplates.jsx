import React, { useState } from 'react';
import { Bot, TrendingUp, Zap, Target, ShieldCheck, DollarSign, AlertTriangle } from 'lucide-react';
import DeploymentModal from './DeploymentModal';

const templates = [
  {
    id: 'scalping',
    name: 'Scalping Bot',
    type: 'scalping',
    description: 'High-frequency micro-trades capturing small price movements',
    backtestWinRate: 73,
    avgProfitPerTrade: 0.8,
    riskScore: 45,
    minCapital: 50,
    icon: Zap,
    color: 'text-accent',
    bgColor: 'bg-accent/10',
    features: [
      'Sub-second execution',
      'Tight spread targeting',
      'Auto gas optimization',
      'Market making mode'
    ],
    performance: {
      '30d': '+12.4%',
      trades: 1247,
      successRate: 73,
      maxDrawdown: '2.1%'
    }
  },
  {
    id: 'arbitrage',
    name: 'Arbitrage Hunter',
    type: 'arbitrage',
    description: 'Cross-DEX price differences exploitation with instant execution',
    backtestWinRate: 89,
    avgProfitPerTrade: 2.3,
    riskScore: 25,
    minCapital: 100,
    icon: Target,
    color: 'text-primary',
    bgColor: 'bg-primary/10',
    features: [
      'Multi-DEX scanning',
      'Flash loan integration',
      'MEV protection',
      'Auto-compound profits'
    ],
    performance: {
      '30d': '+18.7%',
      trades: 342,
      successRate: 89,
      maxDrawdown: '0.8%'
    }
  },
  {
    id: 'memecoin',
    name: 'Memecoin Sniper',
    type: 'memecoin',
    description: 'Early token detection with momentum-based entry/exit signals',
    backtestWinRate: 61,
    avgProfitPerTrade: 15.2,
    riskScore: 85,
    minCapital: 25,
    icon: TrendingUp,
    color: 'text-warning',
    bgColor: 'bg-warning/10',
    features: [
      'New token scanning',
      'Rug pull detection',
      'Social sentiment AI',
      'Quick exit triggers'
    ],
    performance: {
      '30d': '+124.3%',
      trades: 89,
      successRate: 61,
      maxDrawdown: '15.4%'
    }
  },
  // New Vistara-powered agents
  {
    id: 'xlayer',
    name: 'X Layer DeFi Agent',
    type: 'xlayer',
    description: 'AI-powered trading agent specialized for X Layer blockchain operations',
    backtestWinRate: 78,
    avgProfitPerTrade: 3.2,
    riskScore: 35,
    minCapital: 200,
    icon: Bot,
    color: 'text-primary',
    bgColor: 'bg-primary/10',
    features: [
      'X Layer native integration',
      'Real-time market analysis',
      'Advanced risk management',
      'Multi-strategy execution'
    ],
    performance: {
      '30d': '+24.8%',
      trades: 156,
      successRate: 78,
      maxDrawdown: '3.2%'
    },
    vistaraAgent: true
  },
  {
    id: 'okie',
    name: 'Okie Finance Optimizer',
    type: 'okie',
    description: 'Yield farming specialist for Okie Finance protocol optimization',
    backtestWinRate: 85,
    avgProfitPerTrade: 4.1,
    riskScore: 28,
    minCapital: 500,
    icon: DollarSign,
    color: 'text-accent',
    bgColor: 'bg-accent/10',
    features: [
      'Okie Finance integration',
      'Yield optimization',
      'Impermanent loss protection',
      'Auto-compounding'
    ],
    performance: {
      '30d': '+31.5%',
      trades: 89,
      successRate: 85,
      maxDrawdown: '1.8%'
    },
    vistaraAgent: true
  },
  {
    id: 'multi',
    name: 'Multi-Protocol Agent',
    type: 'multi',
    description: 'Advanced cross-protocol arbitrage and strategy coordination',
    backtestWinRate: 82,
    avgProfitPerTrade: 5.7,
    riskScore: 42,
    minCapital: 1000,
    icon: Target,
    color: 'text-warning',
    bgColor: 'bg-warning/10',
    features: [
      'Cross-protocol arbitrage',
      'Multi-chain coordination',
      'Advanced strategy planning',
      'Real-time optimization'
    ],
    performance: {
      '30d': '+42.3%',
      trades: 67,
      successRate: 82,
      maxDrawdown: '4.1%'
    },
    vistaraAgent: true
  }
];

export default function AgentTemplates() {
  const [selectedTemplate, setSelectedTemplate] = useState(null);
  const [showDeployModal, setShowDeployModal] = useState(false);

  const handleDeploy = (template) => {
    setSelectedTemplate(template);
    setShowDeployModal(true);
  };

  const getRiskColor = (score) => {
    if (score <= 30) return 'text-primary';
    if (score <= 60) return 'text-warning';
    return 'text-danger';
  };

  const getRiskBg = (score) => {
    if (score <= 30) return 'bg-primary/20';
    if (score <= 60) return 'bg-warning/20';
    return 'bg-danger/20';
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-4xl font-bold mb-4">AI Trading Agent Templates</h1>
        <p className="text-text-muted text-lg max-w-2xl mx-auto">
          Launch proven trading strategies in 60 seconds. Each template is backtested on X Layer Okie pools 
          with transparent performance metrics.
        </p>
      </div>

      {/* Templates Grid */}
      <div className="grid md:grid-cols-3 gap-6">
        {templates.map((template) => {
          const Icon = template.icon;
          return (
            <div key={template.id} className="glass rounded-card p-6 hover:shadow-card-hover transition-all group">
              {/* Header */}
              <div className="flex items-start justify-between mb-4">
                <div className={`p-3 rounded-lg ${template.bgColor}`}>
                  <Icon className={`w-6 h-6 ${template.color}`} />
                </div>
                <div className={`px-2 py-1 rounded-full text-xs font-medium ${getRiskBg(template.riskScore)} ${getRiskColor(template.riskScore)}`}>
                  Risk: {template.riskScore}/100
                </div>
              </div>

              {/* Content */}
              <h3 className="text-xl font-semibold mb-2">{template.name}</h3>
              <p className="text-text-muted text-sm mb-4">{template.description}</p>

              {/* Performance Metrics */}
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary">{template.performance['30d']}</div>
                  <div className="text-xs text-text-muted">30-Day Return</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold">{template.backtestWinRate}%</div>
                  <div className="text-xs text-text-muted">Win Rate</div>
                </div>
              </div>

              {/* Features */}
              <div className="space-y-2 mb-6">
                {template.features.map((feature, index) => (
                  <div key={index} className="flex items-center space-x-2 text-sm">
                    <ShieldCheck className="w-3 h-3 text-primary" />
                    <span className="text-text-muted">{feature}</span>
                  </div>
                ))}
              </div>

              {/* Stats Row */}
              <div className="flex justify-between text-xs text-text-muted mb-6">
                <span>Trades: {template.performance.trades}</span>
                <span>Min: ${template.minCapital}</span>
                <span>Drawdown: {template.performance.maxDrawdown}</span>
              </div>

              {/* Deploy Button */}
              <button
                onClick={() => handleDeploy(template)}
                className="w-full py-3 bg-primary hover:bg-primary-hover text-white rounded-lg transition-colors group-hover:shadow-glow"
              >
                Deploy Agent
              </button>
            </div>
          );
        })}
      </div>

      {/* Deployment Modal */}
      {showDeployModal && (
        <DeploymentModal
          template={selectedTemplate}
          onClose={() => setShowDeployModal(false)}
        />
      )}
    </div>
  );
}