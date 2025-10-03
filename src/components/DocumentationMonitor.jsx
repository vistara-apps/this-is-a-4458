import React, { useState, useEffect } from 'react';
import { FileText, CheckCircle, AlertCircle, Clock, RefreshCw, ExternalLink, Activity } from 'lucide-react';
import crewaiService from '../services/crewaiService';

export default function DocumentationMonitor() {
  const [docStatus, setDocStatus] = useState({});
  const [isChecking, setIsChecking] = useState(false);
  const [lastCheck, setLastCheck] = useState(null);
  const [checkResults, setCheckResults] = useState({});

  useEffect(() => {
    // Initial load
    setDocStatus(crewaiService.getDocumentationStatus());
    
    // Set up periodic checking
    const interval = setInterval(() => {
      performDocumentationCheck();
    }, 5 * 60 * 1000); // Check every 5 minutes

    return () => clearInterval(interval);
  }, []);

  const performDocumentationCheck = async () => {
    setIsChecking(true);
    try {
      const results = await crewaiService.checkDocumentationUpdates();
      setCheckResults(results);
      setDocStatus(crewaiService.getDocumentationStatus());
      setLastCheck(new Date());
    } catch (error) {
      console.error('Documentation check failed:', error);
    } finally {
      setIsChecking(false);
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'current':
        return <CheckCircle className="w-5 h-5 text-primary" />;
      case 'updated':
        return <AlertCircle className="w-5 h-5 text-warning" />;
      case 'error':
        return <AlertCircle className="w-5 h-5 text-danger" />;
      default:
        return <Clock className="w-5 h-5 text-text-muted" />;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'current':
        return 'text-primary';
      case 'updated':
        return 'text-warning';
      case 'error':
        return 'text-danger';
      default:
        return 'text-text-muted';
    }
  };

  const getStatusBg = (status) => {
    switch (status) {
      case 'current':
        return 'bg-primary/10';
      case 'updated':
        return 'bg-warning/10';
      case 'error':
        return 'bg-danger/10';
      default:
        return 'bg-surface';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-semibold mb-2">Documentation Monitor</h2>
          <p className="text-text-muted">
            Real-time monitoring of X Layer and Okie Finance documentation for API changes and updates
          </p>
        </div>
        <button
          onClick={performDocumentationCheck}
          disabled={isChecking}
          className="flex items-center space-x-2 px-4 py-2 bg-primary hover:bg-primary-hover text-white rounded-lg transition-colors disabled:opacity-50"
        >
          <RefreshCw className={`w-4 h-4 ${isChecking ? 'animate-spin' : ''}`} />
          <span>{isChecking ? 'Checking...' : 'Check Now'}</span>
        </button>
      </div>

      {/* Status Overview */}
      <div className="grid md:grid-cols-2 gap-6">
        {Object.entries(docStatus).map(([key, source]) => (
          <div key={key} className="glass rounded-card p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-3">
                <div className={`p-2 rounded-lg ${getStatusBg(source.status)}`}>
                  <FileText className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold">{source.name}</h3>
                  <p className="text-sm text-text-muted">
                    {source.urls.length} endpoints monitored
                  </p>
                </div>
              </div>
              {getStatusIcon(source.status)}
            </div>

            {/* Status Details */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-text-muted">Status</span>
                <span className={`text-sm font-medium capitalize ${getStatusColor(source.status)}`}>
                  {source.status || 'Pending'}
                </span>
              </div>
              
              {source.lastChecked && (
                <div className="flex items-center justify-between">
                  <span className="text-sm text-text-muted">Last Checked</span>
                  <span className="text-sm">
                    {new Date(source.lastChecked).toLocaleTimeString()}
                  </span>
                </div>
              )}

              {checkResults[key] && (
                <>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-text-muted">API Status</span>
                    <span className={`text-sm font-medium ${
                      checkResults[key].apiStatus === 'operational' ? 'text-primary' : 'text-warning'
                    }`}>
                      {checkResults[key].apiStatus}
                    </span>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-text-muted">Response Time</span>
                    <span className="text-sm">
                      {checkResults[key].responseTime}ms
                    </span>
                  </div>
                </>
              )}
            </div>

            {/* Documentation URLs */}
            <div className="mt-4 pt-4 border-t border-border">
              <h4 className="text-sm font-medium mb-2">Monitored URLs</h4>
              <div className="space-y-1">
                {source.urls.slice(0, 2).map((url, index) => (
                  <a
                    key={index}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center space-x-2 text-xs text-text-muted hover:text-primary transition-colors"
                  >
                    <ExternalLink className="w-3 h-3" />
                    <span className="truncate">{url.replace('https://', '')}</span>
                  </a>
                ))}
                {source.urls.length > 2 && (
                  <span className="text-xs text-text-muted">
                    +{source.urls.length - 2} more URLs
                  </span>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Recent Changes */}
      {Object.keys(checkResults).length > 0 && (
        <div className="glass rounded-card p-6">
          <h3 className="text-lg font-semibold mb-4">Recent Changes Detected</h3>
          <div className="space-y-4">
            {Object.entries(checkResults).map(([key, result]) => (
              <div key={key}>
                <h4 className="font-medium mb-2">{result.source}</h4>
                {result.hasUpdates && result.changes ? (
                  <div className="space-y-2">
                    {result.changes.map((change, index) => (
                      <div key={index} className="flex items-start space-x-2 text-sm">
                        <Activity className="w-4 h-4 text-warning mt-0.5 flex-shrink-0" />
                        <span className="text-text-muted">{change}</span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-sm text-text-muted">No recent changes detected</p>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Last Check Info */}
      {lastCheck && (
        <div className="text-center text-sm text-text-muted">
          Last comprehensive check: {lastCheck.toLocaleString()}
        </div>
      )}
    </div>
  );
}