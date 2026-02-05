import React, { useEffect, useState } from 'react';
import { Activity, AlertCircle, CheckCircle, Cpu, Zap } from 'lucide-react';
import { HealthStatus as HealthStatusType } from '../types/api';

interface HealthStatusProps {
  onHealthUpdate: (health: HealthStatusType | null) => void;
}

const HealthStatus: React.FC<HealthStatusProps> = ({ onHealthUpdate }) => {
  const [health, setHealth] = useState<HealthStatusType | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const checkHealth = async () => {
    try {
      setIsLoading(true);
      setError(null);
      
      const response = await fetch('http://localhost:8000/health');
      
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}: ${response.statusText}`);
      }
      
      const healthData: HealthStatusType = await response.json();
      setHealth(healthData);
      onHealthUpdate(healthData);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to connect to API';
      setError(errorMessage);
      setHealth(null);
      onHealthUpdate(null);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    checkHealth();
    
    // Check health every 30 seconds
    const interval = setInterval(checkHealth, 30000);
    
    return () => clearInterval(interval);
  }, []);

  const getStatusColor = () => {
    if (error || !health) return 'text-red-600 bg-red-50 border-red-200';
    if (health.status === 'healthy' && health.model_loaded) return 'text-green-600 bg-green-50 border-green-200';
    return 'text-yellow-600 bg-yellow-50 border-yellow-200';
  };

  const getStatusIcon = () => {
    if (isLoading) return <Activity className="w-4 h-4 animate-spin" />;
    if (error || !health) return <AlertCircle className="w-4 h-4" />;
    if (health.status === 'healthy' && health.model_loaded) return <CheckCircle className="w-4 h-4" />;
    return <AlertCircle className="w-4 h-4" />;
  };

  const getStatusText = () => {
    if (isLoading) return 'Checking...';
    if (error) return 'API Offline';
    if (!health) return 'Unknown';
    if (!health.model_loaded) return 'Model Loading';
    return 'Ready';
  };

  return (
    <div className="flex items-center space-x-4">
      {/* Status Indicator */}
      <div className={`flex items-center space-x-2 px-3 py-1 rounded-full border text-sm font-medium ${getStatusColor()}`}>
        {getStatusIcon()}
        <span>{getStatusText()}</span>
      </div>

      {/* Detailed Status (when healthy) */}
      {health && health.model_loaded && (
        <div className="hidden md:flex items-center space-x-4 text-sm text-gray-600">
          <div className="flex items-center space-x-1">
            <Cpu className="w-4 h-4" />
            <span>{health.device.toUpperCase()}</span>
          </div>
          <div className="flex items-center space-x-1">
            <Zap className="w-4 h-4" />
            <span>v{health.version}</span>
          </div>
        </div>
      )}

      {/* Refresh Button */}
      <button
        onClick={checkHealth}
        disabled={isLoading}
        className="p-2 text-gray-400 hover:text-gray-600 transition-colors disabled:opacity-50"
        title="Refresh status"
      >
        <Activity className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
      </button>
    </div>
  );
};

export default HealthStatus;