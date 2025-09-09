import React, { useState } from 'react';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import Select from '../../components/ui/Select';
import ModelMetricsCard from './components/ModelMetricsCard';
import ModelLeaderboard from './components/ModelLeaderboard';
import PerformanceChart from './components/PerformanceChart';
import ConfusionMatrix from './components/ConfusionMatrix';
import FeatureImportance from './components/FeatureImportance';
import ModelDriftDetection from './components/ModelDriftDetection';

const ModelPerformancePredictionAnalytics = () => {
  const [selectedModel, setSelectedModel] = useState('all');
  const [evaluationDataset, setEvaluationDataset] = useState('test_2025');
  const [confidenceThreshold, setConfidenceThreshold] = useState(0.8);
  const [predictionHorizon, setPredictionHorizon] = useState('30d');
  const [showBenchmarks, setShowBenchmarks] = useState(true);

  const modelOptions = [
    { value: 'all', label: 'All Models' },
    { value: 'ganga-v3', label: 'Ganga-v3.2' },
    { value: 'jalnet-resnet', label: 'JalNet-ResNet50' },
    { value: 'nidhi-transformer', label: 'Nidhi-Transformer' },
    { value: 'fauna-yolo', label: 'Fauna-YOLO' }
  ];

  const datasetOptions = [
    { value: 'test_2025', label: 'Test Dataset 2025' },
    { value: 'validation_2024', label: 'Validation Dataset 2024' },
    { value: 'field_samples', label: 'Field Samples' },
    { value: 'synthetic_data', label: 'Synthetic Data' }
  ];

  const horizonOptions = [
    { value: '7d', label: '7 Days' },
    { value: '30d', label: '30 Days' },
    { value: '90d', label: '90 Days' },
    { value: '1y', label: '1 Year' }
  ];

  const metricsData = [
    {
      title: 'Overall Accuracy',
      value: '94.7%',
      change: '+2.3%',
      changeType: 'positive',
      icon: 'Target',
      description: 'Average accuracy across all species'
    },
    {
      title: 'Precision Score',
      value: '92.3%',
      change: '+1.8%',
      changeType: 'positive',
      icon: 'Crosshair',
      description: 'True positive rate'
    },
    {
      title: 'Recall Score',
      value: '96.1%',
      change: '+0.9%',
      changeType: 'positive',
      icon: 'Search',
      description: 'Sensitivity measure'
    },
    {
      title: 'F1-Score',
      value: '94.2%',
      change: '+1.4%',
      changeType: 'positive',
      icon: 'BarChart',
      description: 'Harmonic mean of precision and recall'
    },
    {
      title: 'Prediction Confidence',
      value: '87.6%',
      change: '-0.5%',
      changeType: 'negative',
      icon: 'TrendingUp',
      description: 'Average confidence score'
    },
    {
      title: 'Computational Efficiency',
      value: '156ms',
      change: '-12ms',
      changeType: 'positive',
      icon: 'Zap',
      description: 'Average inference time'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page Header */}
        <div className="mb-8">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4 gap-4">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 flex items-center">
                <Icon name="Brain" size={24} className="mr-3 text-primary" />
                Model Performance & Prediction Analytics
              </h2>
              <p className="text-gray-600 mt-1">
                Monitor model performance for species identification and population forecasting
              </p>
            </div>
            <div className="text-sm text-gray-500 text-left sm:text-right flex-shrink-0">
              Last updated: {new Date()?.toLocaleString('en-IN', {
                month: 'short',
                day: 'numeric',
                year: 'numeric',
                hour: '2-digit',
                minute: '2-digit'
              })}
            </div>
          </div>

          {/* Control Panel */}
          <div className="bg-white rounded-lg p-4 sm:p-6 shadow-md mb-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              <Select
                label="Model Version"
                options={modelOptions}
                value={selectedModel}
                onChange={setSelectedModel}
              />
              <Select
                label="Evaluation Dataset"
                options={datasetOptions}
                value={evaluationDataset}
                onChange={setEvaluationDataset}
              />
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Confidence Threshold
                </label>
                <div className="flex items-center space-x-2">
                  <input
                    type="range"
                    min="0.1"
                    max="1.0"
                    step="0.1"
                    value={confidenceThreshold}
                    onChange={(e) => setConfidenceThreshold(parseFloat(e?.target?.value))}
                    className="flex-1"
                  />
                  <span className="text-sm font-medium text-gray-900 w-12">
                    {confidenceThreshold}
                  </span>
                </div>
              </div>
              <Select
                label="Prediction Horizon"
                options={horizonOptions}
                value={predictionHorizon}
                onChange={setPredictionHorizon}
              />
              <div className="flex items-end">
                <label className="flex items-center space-x-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={showBenchmarks}
                    onChange={(e) => setShowBenchmarks(e?.target?.checked)}
                    className="rounded border-gray-300 text-primary focus:ring-primary"
                  />
                  <span className="text-sm text-gray-700">Show Benchmarks</span>
                </label>
              </div>
            </div>
          </div>
        </div>

        {/* Metrics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {metricsData?.map((metric, index) => (
            <ModelMetricsCard
              key={index}
              title={metric?.title}
              value={metric?.value}
              change={metric?.change}
              changeType={metric?.changeType}
              icon={metric?.icon}
              description={metric?.description}
            />
          ))}
        </div>

        {/* Main Dashboard Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 mb-8">
          {/* Performance Chart */}
          <div className="lg:col-span-3">
            <PerformanceChart />
          </div>
          
          {/* Model Leaderboard */}
          <div className="lg:col-span-1">
            <ModelLeaderboard />
          </div>
        </div>

        {/* Confusion Matrix */}
        <div className="mb-8">
          <ConfusionMatrix />
        </div>

        {/* Advanced Analytics Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          <FeatureImportance />
          <ModelDriftDetection />
        </div>

        {/* Export and Actions */}
        <div className="bg-white rounded-lg p-6 shadow-md">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className='text-center md:text-left'>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Export Analytics</h3>
              <p className="text-gray-600">
                Download comprehensive reports for research and model validation
              </p>
            </div>
            <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4">
              <Button variant="outline" iconName="FileText" iconPosition="left">
                Summary
              </Button>
              <Button variant="outline" iconName="BarChart" iconPosition="left">
                Visuals
              </Button>
              <Button variant="default" iconName="Download" iconPosition="left">
                Full Report
              </Button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default ModelPerformancePredictionAnalytics;