import React, { useState } from 'react';
import { X, DollarSign, Shield, Settings, CheckCircle } from 'lucide-react';
import { useAgent } from '../context/AgentContext';

export default function DeploymentModal({ template, onClose }) {
  const { deployAgent, deployVistaraAgent } = useAgent();
  const [step, setStep] = useState(1);
  const [capital, setCapital] = useState(template.minCapital);
  const [riskSettings, setRiskSettings] = useState({
    maxSlippage: 5,
    maxIL: 3,
    gasLimit: 1000000
  });
  const [isDeploying, setIsDeploying] = useState(false);
  const [deploymentComplete, setDeploymentComplete] = useState(false);

  const handleDeploy = async () => {
    setIsDeploying(true);
    
    try {
      if (template.vistaraAgent) {
        // Deploy Vistara-powered agent
        await deployVistaraAgent(template.type, {
          capital,
          riskSettings,
          riskScore: template.riskScore
        });
      } else {
        // Deploy traditional agent
        await new Promise(resolve => setTimeout(resolve, 2000));
        deployAgent(template, capital, riskSettings);
      }
      
      setIsDeploying(false);
      setDeploymentComplete(true);
      
      // Auto close after success
      setTimeout(() => {
        onClose();
      }, 2000);
    } catch (error) {
      console.error('Deployment failed:', error);
      setIsDeploying(false);
      // Handle error - could show error message to user
    }
  };

  const canProceed = capital >= template.minCapital;

  if (deploymentComplete) {
    return (
      <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
        <div className="glass rounded-card p-8 max-w-md w-full text-center">
          <CheckCircle className="w-16 h-16 text-primary mx-auto mb-4" />
          <h3 className="text-2xl font-semibold mb-2">Agent Deployed!</h3>
          <p className="text-text-muted">
            Your {template.name} is now live and hunting profits on X Layer.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="glass rounded-card p-6 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-semibold">Deploy {template.name}</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-surface-hover rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Progress Steps */}
        <div className="flex items-center justify-center mb-8">
          <div className="flex items-center space-x-4">
            {[1, 2, 3].map((num) => (
              <React.Fragment key={num}>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                  step >= num ? 'bg-primary text-white' : 'bg-surface text-text-muted'
                }`}>
                  {num}
                </div>
                {num < 3 && (
                  <div className={`w-8 h-0.5 ${step > num ? 'bg-primary' : 'bg-surface'}`} />
                )}
              </React.Fragment>
            ))}
          </div>
        </div>

        {/* Step 1: Capital Allocation */}
        {step === 1 && (
          <div className="space-y-6">
            <div className="text-center">
              <DollarSign className="w-12 h-12 text-primary mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Set Capital Allocation</h3>
              <p className="text-text-muted">
                Choose how much capital to allocate to this agent. Minimum: ${template.minCapital}
              </p>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Capital Amount (USD)</label>
                <input
                  type="number"
                  value={capital}
                  onChange={(e) => setCapital(Number(e.target.value))}
                  min={template.minCapital}
                  max={10000}
                  className="w-full px-4 py-3 bg-surface border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                  placeholder={`Minimum $${template.minCapital}`}
                />
              </div>

              <div className="flex space-x-2">
                {[50, 100, 250, 500].map((amount) => (
                  <button
                    key={amount}
                    onClick={() => setCapital(amount)}
                    className={`px-3 py-2 rounded-lg text-sm transition-colors ${
                      capital === amount
                        ? 'bg-primary text-white'
                        : 'bg-surface hover:bg-surface-hover'
                    }`}
                  >
                    ${amount}
                  </button>
                ))}
              </div>

              <div className="p-4 bg-surface/50 rounded-lg">
                <div className="text-sm space-y-1">
                  <div className="flex justify-between">
                    <span className="text-text-muted">Estimated Daily Profit</span>
                    <span className="text-primary">${(capital * 0.008).toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-text-muted">Platform Fee (10%)</span>
                    <span className="text-text-muted">${(capital * 0.0008).toFixed(2)}</span>
                  </div>
                </div>
              </div>
            </div>

            <button
              onClick={() => setStep(2)}
              disabled={!canProceed}
              className="w-full py-3 bg-primary hover:bg-primary-hover disabled:bg-surface disabled:text-text-muted text-white rounded-lg transition-colors"
            >
              {canProceed ? 'Continue' : `Minimum $${template.minCapital} required`}
            </button>
          </div>
        )}

        {/* Step 2: Risk Settings */}
        {step === 2 && (
          <div className="space-y-6">
            <div className="text-center">
              <Shield className="w-12 h-12 text-primary mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Configure Risk Controls</h3>
              <p className="text-text-muted">
                Set safety limits to protect your capital from unexpected market conditions
              </p>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">
                  Max Slippage: {riskSettings.maxSlippage}%
                </label>
                <input
                  type="range"
                  min="1"
                  max="10"
                  value={riskSettings.maxSlippage}
                  onChange={(e) => setRiskSettings(prev => ({ ...prev, maxSlippage: Number(e.target.value) }))}
                  className="w-full"
                />
                <div className="flex justify-between text-xs text-text-muted mt-1">
                  <span>1% (Conservative)</span>
                  <span>10% (Aggressive)</span>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  Max Impermanent Loss: {riskSettings.maxIL}%
                </label>
                <input
                  type="range"
                  min="1"
                  max="10"
                  value={riskSettings.maxIL}
                  onChange={(e) => setRiskSettings(prev => ({ ...prev, maxIL: Number(e.target.value) }))}
                  className="w-full"
                />
                <div className="flex justify-between text-xs text-text-muted mt-1">
                  <span>1% (Safe)</span>
                  <span>10% (Risky)</span>
                </div>
              </div>

              <div className="p-4 bg-warning/10 border border-warning/20 rounded-lg">
                <div className="flex items-start space-x-2">
                  <Shield className="w-4 h-4 text-warning mt-0.5" />
                  <div className="text-sm">
                    <div className="font-medium text-warning">Safety Features Enabled</div>
                    <ul className="text-text-muted mt-1 space-y-1">
                      <li>• Emergency kill switch available 24/7</li>
                      <li>• Automatic position sizing based on volatility</li>
                      <li>• Multi-DEX fallback routing</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex space-x-3">
              <button
                onClick={() => setStep(1)}
                className="flex-1 py-3 border border-border hover:bg-surface-hover rounded-lg transition-colors"
              >
                Back
              </button>
              <button
                onClick={() => setStep(3)}
                className="flex-1 py-3 bg-primary hover:bg-primary-hover text-white rounded-lg transition-colors"
              >
                Continue
              </button>
            </div>
          </div>
        )}

        {/* Step 3: Review & Deploy */}
        {step === 3 && (
          <div className="space-y-6">
            <div className="text-center">
              <Settings className="w-12 h-12 text-primary mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Review & Deploy</h3>
              <p className="text-text-muted">
                Confirm your settings and deploy your agent to start trading
              </p>
            </div>

            <div className="space-y-4">
              <div className="p-4 bg-surface/50 rounded-lg space-y-3">
                <div className="flex justify-between">
                  <span className="text-text-muted">Agent Template</span>
                  <span className="font-medium">{template.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-text-muted">Capital Allocation</span>
                  <span className="font-medium">${capital}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-text-muted">Max Slippage</span>
                  <span className="font-medium">{riskSettings.maxSlippage}%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-text-muted">Max Impermanent Loss</span>
                  <span className="font-medium">{riskSettings.maxIL}%</span>
                </div>
                <hr className="border-border" />
                <div className="flex justify-between">
                  <span className="text-text-muted">Platform Fee</span>
                  <span className="font-medium">10% of profits</span>
                </div>
              </div>

              <div className="p-4 bg-primary/10 border border-primary/20 rounded-lg">
                <div className="text-sm text-center">
                  <div className="font-medium text-primary">Ready to Deploy</div>
                  <div className="text-text-muted mt-1">
                    Your agent will start trading immediately on verified X Layer pools
                  </div>
                </div>
              </div>
            </div>

            <div className="flex space-x-3">
              <button
                onClick={() => setStep(2)}
                className="flex-1 py-3 border border-border hover:bg-surface-hover rounded-lg transition-colors"
              >
                Back
              </button>
              <button
                onClick={handleDeploy}
                disabled={isDeploying}
                className="flex-1 py-3 bg-primary hover:bg-primary-hover disabled:opacity-50 text-white rounded-lg transition-colors"
              >
                {isDeploying ? 'Deploying...' : 'Deploy Agent'}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}