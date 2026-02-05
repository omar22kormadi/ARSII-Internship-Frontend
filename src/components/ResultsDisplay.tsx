import React from 'react';
import { AlertTriangle, CheckCircle, TrendingUp, Info, Activity, Target } from 'lucide-react';
import { PredictionResult } from '../types/api';

interface ResultsDisplayProps {
  prediction: PredictionResult;
}

const ResultsDisplay: React.FC<ResultsDisplayProps> = ({ prediction }) => {
  const getRiskColor = (riskLevel: string) => {
    switch (riskLevel.toLowerCase()) {
      case 'high risk':
      case 'high':
        return 'text-red-600 bg-red-50 border-red-200';
      case 'moderate risk':
      case 'moderate':
        return 'text-orange-600 bg-orange-50 border-orange-200';
      case 'low risk':
      case 'low':
        return 'text-green-600 bg-green-50 border-green-200';
      default:
        return 'text-gray-600 bg-gray-50 border-gray-200';
    }
  };

  const getCharacteristicIcon = (charKey: string) => {
    switch (charKey) {
      case 'malignancy':
        return <AlertTriangle className="w-4 h-4" />;
      case 'subtlety':
        return <Target className="w-4 h-4" />;
      default:
        return <Activity className="w-4 h-4" />;
    }
  };

  const getScoreColor = (value: number, maxValue: number = 5) => {
    const percentage = value / maxValue;
    if (percentage >= 0.8) return 'bg-red-500';
    if (percentage >= 0.6) return 'bg-orange-500';
    if (percentage >= 0.4) return 'bg-yellow-500';
    return 'bg-green-500';
  };

  return (
    <div className="space-y-6">
      {/* Main Result */}
      <div className={`rounded-xl p-6 border-2 ${
        prediction.has_nodule 
          ? 'bg-orange-50 border-orange-200' 
          : 'bg-green-50 border-green-200'
      }`}>
        <div className="flex items-center space-x-4 mb-4">
          <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
            prediction.has_nodule ? 'bg-orange-100' : 'bg-green-100'
          }`}>
            {prediction.has_nodule ? (
              <AlertTriangle className="w-6 h-6 text-orange-600" />
            ) : (
              <CheckCircle className="w-6 h-6 text-green-600" />
            )}
          </div>
          <div>
            <h3 className={`text-2xl font-bold ${
              prediction.has_nodule ? 'text-orange-900' : 'text-green-900'
            }`}>
              {prediction.has_nodule ? 'Nodule Detected' : 'No Nodule Detected'}
            </h3>
            <p className={`text-sm ${
              prediction.has_nodule ? 'text-orange-700' : 'text-green-700'
            }`}>
              {prediction.message}
            </p>
          </div>
        </div>

        {/* Confidence Metrics */}
        <div className="grid md:grid-cols-3 gap-4">
          <div className="bg-white rounded-lg p-4 border border-gray-200">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-600">Overall Confidence</span>
              <TrendingUp className="w-4 h-4 text-gray-400" />
            </div>
            <div className="text-2xl font-bold text-gray-900">
              {(prediction.confidence * 100).toFixed(1)}%
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
              <div 
                className="bg-blue-600 h-2 rounded-full transition-all duration-500"
                style={{ width: `${prediction.confidence * 100}%` }}
              />
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 border border-gray-200">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-600">Nodule Probability</span>
              <AlertTriangle className="w-4 h-4 text-orange-400" />
            </div>
            <div className="text-2xl font-bold text-orange-600">
              {(prediction.nodule_probability * 100).toFixed(1)}%
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
              <div 
                className="bg-orange-500 h-2 rounded-full transition-all duration-500"
                style={{ width: `${prediction.nodule_probability * 100}%` }}
              />
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 border border-gray-200">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-600">Normal Probability</span>
              <CheckCircle className="w-4 h-4 text-green-400" />
            </div>
            <div className="text-2xl font-bold text-green-600">
              {(prediction.no_nodule_probability * 100).toFixed(1)}%
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
              <div 
                className="bg-green-500 h-2 rounded-full transition-all duration-500"
                style={{ width: `${prediction.no_nodule_probability * 100}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Characteristics Analysis */}
      {prediction.has_nodule && Object.keys(prediction.characteristics).length > 0 && (
        <div className="bg-white rounded-xl p-6 border border-gray-200">
          <div className="flex items-center space-x-2 mb-6">
            <Info className="w-5 h-5 text-blue-600" />
            <h4 className="text-xl font-bold text-gray-900">Nodule Characteristics</h4>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {Object.entries(prediction.characteristics).map(([key, char]) => (
              <div key={key} className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center space-x-2">
                    {getCharacteristicIcon(key)}
                    <span className="font-semibold text-gray-900">{char.name}</span>
                  </div>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium border ${getRiskColor(char.risk_level)}`}>
                    {char.risk_level}
                  </span>
                </div>

                <div className="mb-3">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm text-gray-600">Score</span>
                    <span className="text-lg font-bold text-gray-900">
                      {char.value}/{key === 'calcification' ? '6' : '5'}
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className={`h-2 rounded-full transition-all duration-500 ${getScoreColor(char.value, key === 'calcification' ? 6 : 5)}`}
                      style={{ width: `${(char.value / (key === 'calcification' ? 6 : 5)) * 100}%` }}
                    />
                  </div>
                </div>

                <p className="text-xs text-gray-600 leading-relaxed">
                  {char.description}
                </p>
              </div>
            ))}
          </div>

          {/* Key Findings Summary */}
          <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
            <h5 className="font-semibold text-blue-900 mb-2">Key Findings Summary</h5>
            <div className="text-sm text-blue-800 space-y-1">
              {prediction.characteristics.malignancy && (
                <p>
                  • Malignancy risk: <strong>{prediction.characteristics.malignancy.risk_level}</strong> 
                  (Score: {prediction.characteristics.malignancy.value}/5)
                </p>
              )}
              {prediction.characteristics.subtlety && (
                <p>
                  • Nodule visibility: <strong>{prediction.characteristics.subtlety.value}/5</strong>
                  {prediction.characteristics.subtlety.value >= 4 ? ' (Highly visible)' : 
                   prediction.characteristics.subtlety.value >= 3 ? ' (Moderately visible)' : ' (Subtle)'}
                </p>
              )}
              {prediction.characteristics.sphericity && (
                <p>
                  • Shape: <strong>{prediction.characteristics.sphericity.value}/5</strong>
                  {prediction.characteristics.sphericity.value >= 4 ? ' (Round/spherical)' : 
                   prediction.characteristics.sphericity.value >= 3 ? ' (Oval)' : ' (Irregular)'}
                </p>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Technical Details */}
      <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
        <h5 className="font-semibold text-gray-900 mb-2">Technical Details</h5>
        <div className="grid md:grid-cols-2 gap-4 text-sm text-gray-600">
          <div>
            <span className="font-medium">Model:</span> ResNet50 + Multi-task CNN
          </div>
          <div>
            <span className="font-medium">Dataset:</span> LIDC-IDRI
          </div>
          <div>
            <span className="font-medium">Analysis ID:</span> {prediction.analysis_id}
          </div>
          <div>
            <span className="font-medium">Processing Time:</span> ~2-5 seconds
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResultsDisplay;