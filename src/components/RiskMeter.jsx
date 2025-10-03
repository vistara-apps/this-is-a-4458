import React from 'react';

export default function RiskMeter({ label, value, max, unit }) {
  const percentage = (value / max) * 100;
  
  const getColor = () => {
    if (percentage <= 50) return 'text-primary';
    if (percentage <= 80) return 'text-warning';
    return 'text-danger';
  };

  const getBgColor = () => {
    if (percentage <= 50) return 'bg-primary';
    if (percentage <= 80) return 'bg-warning';
    return 'bg-danger';
  };

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium">{label}</span>
        <span className={`text-sm font-mono ${getColor()}`}>
          {value.toFixed(1)}{unit}
        </span>
      </div>
      
      <div className="relative">
        <div className="w-full bg-surface rounded-full h-2">
          <div 
            className={`h-2 rounded-full transition-all ${getBgColor()}`}
            style={{ width: `${Math.min(percentage, 100)}%` }}
          />
        </div>
        
        {/* Threshold marker */}
        <div 
          className="absolute top-0 w-0.5 h-2 bg-text-muted"
          style={{ left: `${(max / max) * 100}%` }}
        />
      </div>
      
      <div className="flex justify-between text-xs text-text-muted">
        <span>0{unit}</span>
        <span className="text-danger">Max: {max}{unit}</span>
      </div>
    </div>
  );
}