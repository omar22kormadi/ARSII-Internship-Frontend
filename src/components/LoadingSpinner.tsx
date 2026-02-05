import React from 'react';
import { Brain, Activity } from 'lucide-react';

const LoadingSpinner: React.FC = () => {
  return (
    <div className="flex flex-col items-center space-y-4">
      {/* Main spinner with brain icon */}
      <div className="relative">
        <div className="w-16 h-16 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin"></div>
        <div className="absolute inset-0 flex items-center justify-center">
          <Brain className="w-6 h-6 text-blue-600" />
        </div>
      </div>

      {/* Processing steps animation */}
      <div className="flex items-center space-x-2">
        <div className="flex space-x-1">
          <div className="w-2 h-2 bg-blue-600 rounded-full animate-pulse"></div>
          <div className="w-2 h-2 bg-blue-600 rounded-full animate-pulse" style={{ animationDelay: '0.2s' }}></div>
          <div className="w-2 h-2 bg-blue-600 rounded-full animate-pulse" style={{ animationDelay: '0.4s' }}></div>
        </div>
        <Activity className="w-4 h-4 text-blue-600 animate-pulse" />
      </div>

      {/* Processing steps text */}
      <div className="text-center space-y-1">
        <div className="flex items-center justify-center space-x-2 text-sm text-gray-600">
          <span className="inline-block w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
          <span>Image preprocessing</span>
        </div>
        <div className="flex items-center justify-center space-x-2 text-sm text-gray-600">
          <span className="inline-block w-2 h-2 bg-blue-500 rounded-full animate-pulse" style={{ animationDelay: '0.5s' }}></span>
          <span>Feature extraction</span>
        </div>
        <div className="flex items-center justify-center space-x-2 text-sm text-gray-600">
          <span className="inline-block w-2 h-2 bg-purple-500 rounded-full animate-pulse" style={{ animationDelay: '1s' }}></span>
          <span>Neural network inference</span>
        </div>
      </div>
    </div>
  );
};

export default LoadingSpinner;