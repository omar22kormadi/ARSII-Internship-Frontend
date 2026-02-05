import React, { useState, useCallback } from 'react';
import { Upload, Activity, Brain, AlertTriangle, CheckCircle, FileText, Zap, Shield, Clock } from 'lucide-react';
import ImageUpload from './components/ImageUpload';
import ResultsDisplay from './components/ResultsDisplay';
import HealthStatus from './components/HealthStatus';
import LoadingSpinner from './components/LoadingSpinner';
import { PredictionResult, HealthStatus as HealthStatusType } from './types/api';

function App() {
  const [prediction, setPrediction] = useState<PredictionResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [healthStatus, setHealthStatus] = useState<HealthStatusType | null>(null);

  const handlePrediction = useCallback(async (file: File) => {
    setIsLoading(true);
    setError(null);
    setPrediction(null);

    try {
      const formData = new FormData();
      formData.append('file', file);

      const response = await fetch('http://localhost:8000/predict', {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const result: PredictionResult = await response.json();
      setPrediction(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unexpected error occurred');
    } finally {
      setIsLoading(false);
    }
  }, []);

  const handleReset = useCallback(() => {
    setPrediction(null);
    setError(null);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-blue-600 rounded-lg">
                <Brain className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">Lung Nodule Classifier</h1>
              </div>
            </div>
            <HealthStatus onHealthUpdate={setHealthStatus} />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center space-x-2 bg-blue-100 text-blue-800 px-4 py-2 rounded-full text-sm font-medium mb-4">
            <Zap className="w-4 h-4" />
            <span>Advanced Deep Learning Technology</span>
          </div>
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Professional CT Scan Analysis
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Upload your CT scan images for instant nodule detection and comprehensive characteristic analysis 
            using state-of-the-art ResNet50 architecture trained on the LIDC-IDRI dataset.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
              <Activity className="w-6 h-6 text-green-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Real-time Detection</h3>
            <p className="text-gray-600">Instant nodule detection with confidence scores and probability analysis.</p>
          </div>
          
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
              <FileText className="w-6 h-6 text-purple-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Detailed Analysis</h3>
            <p className="text-gray-600">Comprehensive nodule characteristics including malignancy, texture, and morphology.</p>
          </div>
          
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
              <Shield className="w-6 h-6 text-blue-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Medical Grade</h3>
            <p className="text-gray-600">Trained on clinical data with professional-grade accuracy and reliability.</p>
          </div>
        </div>

        {/* Main Analysis Section */}
        <div className="bg-white rounded-2xl shadow-lg border border-gray-200 overflow-hidden">
          <div className="p-8">
            {!prediction && !isLoading && (
              <div className="text-center">
                <div className="mb-8">
                  <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Upload className="w-10 h-10 text-blue-600" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">Upload CT Scan Image</h3>
                  <p className="text-gray-600 mb-6">
                    Select a CT scan image for analysis. Supported formats: JPEG, PNG, DICOM
                  </p>
                </div>
                <ImageUpload onUpload={handlePrediction} disabled={isLoading} />
              </div>
            )}

            {isLoading && (
              <div className="text-center py-12">
                <LoadingSpinner />
                <div className="mt-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">Analyzing Image</h3>
                  <p className="text-gray-600">
                    Our AI model is processing your CT scan. This may take a few moments...
                  </p>
                  <div className="flex items-center justify-center space-x-4 mt-4 text-sm text-gray-500">
                    <div className="flex items-center space-x-1">
                      <Clock className="w-4 h-4" />
                      <span>Processing time: ~5-10 seconds</span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {error && (
              <div className="text-center py-12">
                <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <AlertTriangle className="w-8 h-8 text-red-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Analysis Failed</h3>
                <p className="text-red-600 mb-6">{error}</p>
                <button
                  onClick={handleReset}
                  className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Try Again
                </button>
              </div>
            )}

            {prediction && (
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center space-x-3">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                      prediction.has_nodule ? 'bg-orange-100' : 'bg-green-100'
                    }`}>
                      {prediction.has_nodule ? (
                        <AlertTriangle className="w-5 h-5 text-orange-600" />
                      ) : (
                        <CheckCircle className="w-5 h-5 text-green-600" />
                      )}
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-900">Analysis Complete</h3>
                      <p className="text-sm text-gray-500">Analysis ID: {prediction.analysis_id}</p>
                    </div>
                  </div>
                  <button
                    onClick={handleReset}
                    className="bg-gray-100 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-200 transition-colors"
                  >
                    New Analysis
                  </button>
                </div>
                <ResultsDisplay prediction={prediction} />
              </div>
            )}
          </div>
        </div>

      
      </main>

      {/* Footer */}
      <footer className="bg-gray-50 border-t border-gray-200 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center text-gray-600">
            <p className="mb-2">Lung Nodule Classifier v1.0.0</p>
            <p className="text-sm">
              Powered by ResNet50 architecture trained on LIDC-IDRI dataset
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;