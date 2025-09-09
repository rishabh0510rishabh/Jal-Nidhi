import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';

const ConfusionMatrix = () => {
  const [selectedModel, setSelectedModel] = useState('DeepFish-CNN-v3.2');
  const [showDetails, setShowDetails] = useState(false);

  const models = [
    'DeepFish-CNN-v3.2',
    'MarineNet-ResNet50',
    'OceanAI-Transformer',
    'BioDiversity-YOLO'
  ];

  const confusionData = [
    { actual: 'Tuna', predicted: 'Tuna', count: 847, percentage: 94.2 },
    { actual: 'Tuna', predicted: 'Salmon', count: 32, percentage: 3.6 },
    { actual: 'Tuna', predicted: 'Mackerel', count: 21, percentage: 2.3 },
    { actual: 'Salmon', predicted: 'Salmon', count: 923, percentage: 91.8 },
    { actual: 'Salmon', predicted: 'Tuna', count: 45, percentage: 4.5 },
    { actual: 'Salmon', predicted: 'Trout', count: 37, percentage: 3.7 },
    { actual: 'Mackerel', predicted: 'Mackerel', count: 756, percentage: 89.3 },
    { actual: 'Mackerel', predicted: 'Sardine', count: 54, percentage: 6.4 },
    { actual: 'Mackerel', predicted: 'Tuna', count: 36, percentage: 4.3 },
    { actual: 'Sardine', predicted: 'Sardine', count: 678, percentage: 87.1 },
    { actual: 'Sardine', predicted: 'Mackerel', count: 67, percentage: 8.6 },
    { actual: 'Sardine', predicted: 'Anchovy', count: 33, percentage: 4.2 }
  ];

  const species = ['Tuna', 'Salmon', 'Mackerel', 'Sardine'];

  const getIntensityColor = (percentage) => {
    if (percentage >= 85) return 'bg-green-600 text-white';
    if (percentage >= 70) return 'bg-green-400 text-white';
    if (percentage >= 50) return 'bg-yellow-400 text-gray-900';
    if (percentage >= 30) return 'bg-orange-400 text-white';
    return 'bg-red-400 text-white';
  };

  const getMatrixValue = (actual, predicted) => {
    const entry = confusionData?.find(d => d?.actual === actual && d?.predicted === predicted);
    return entry || { count: 0, percentage: 0 };
  };

  const misclassifiedExamples = [
    {
      id: 1,
      actual: 'Tuna',
      predicted: 'Salmon',
      confidence: 0.73,
      image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=100&h=100&fit=crop',
      reason: 'Similar body shape and coloration'
    },
    {
      id: 2,
      actual: 'Salmon',
      predicted: 'Trout',
      confidence: 0.68,
      image: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=100&h=100&fit=crop',
      reason: 'Overlapping fin patterns'
    },
    {
      id: 3,
      actual: 'Mackerel',
      predicted: 'Sardine',
      confidence: 0.71,
      image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=100&h=100&fit=crop',
      reason: 'Size similarity in juvenile specimens'
    }
  ];

  return (
    <div className="bg-white rounded-lg ocean-shadow">
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900 flex items-center">
            <Icon name="Grid3X3" size={20} className="mr-2" />
            Confusion Matrix Analysis
          </h3>
          <div className="flex items-center space-x-4">
            <select
              value={selectedModel}
              onChange={(e) => setSelectedModel(e?.target?.value)}
              className="px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            >
              {models?.map((model) => (
                <option key={model} value={model}>{model}</option>
              ))}
            </select>
            <button
              onClick={() => setShowDetails(!showDetails)}
              className={`px-3 py-2 rounded-md text-sm font-medium ocean-transition ${
                showDetails
                  ? 'bg-primary text-white' :'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {showDetails ? 'Hide Details' : 'Show Details'}
            </button>
          </div>
        </div>
      </div>
      <div className="p-6">
        <div className="mb-6">
          <div className="grid grid-cols-5 gap-2">
            <div className="text-center text-sm font-medium text-gray-700 p-2">
              Actual \ Predicted
            </div>
            {species?.map((species) => (
              <div key={species} className="text-center text-sm font-medium text-gray-700 p-2 bg-gray-50 rounded">
                {species}
              </div>
            ))}
            
            {species?.map((actualSpecies) => (
              <React.Fragment key={actualSpecies}>
                <div className="text-center text-sm font-medium text-gray-700 p-2 bg-gray-50 rounded">
                  {actualSpecies}
                </div>
                {species?.map((predictedSpecies) => {
                  const value = getMatrixValue(actualSpecies, predictedSpecies);
                  return (
                    <div
                      key={`${actualSpecies}-${predictedSpecies}`}
                      className={`text-center p-3 rounded text-sm font-medium cursor-pointer ocean-transition hover:scale-105 ${getIntensityColor(value?.percentage)}`}
                      title={`${actualSpecies} → ${predictedSpecies}: ${value?.count} samples (${value?.percentage}%)`}
                    >
                      <div className="font-bold">{value?.count}</div>
                      <div className="text-xs opacity-90">{value?.percentage}%</div>
                    </div>
                  );
                })}
              </React.Fragment>
            ))}
          </div>
        </div>

        {showDetails && (
          <div className="border-t border-gray-200 pt-6">
            <h4 className="text-md font-semibold text-gray-900 mb-4 flex items-center">
              <Icon name="AlertTriangle" size={16} className="mr-2 text-orange-500" />
              Misclassified Examples
            </h4>
            <div className="space-y-4">
              {misclassifiedExamples?.map((example) => (
                <div key={example?.id} className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg">
                  <img
                    src={example?.image}
                    alt={`Misclassified ${example?.actual}`}
                    className="w-16 h-16 rounded-lg object-cover"
                  />
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-1">
                      <span className="text-sm font-medium text-gray-900">
                        Actual: {example?.actual}
                      </span>
                      <Icon name="ArrowRight" size={14} className="text-gray-400" />
                      <span className="text-sm font-medium text-red-600">
                        Predicted: {example?.predicted}
                      </span>
                    </div>
                    <div className="text-sm text-gray-600 mb-1">
                      Confidence: {(example?.confidence * 100)?.toFixed(1)}%
                    </div>
                    <div className="text-sm text-gray-500">
                      {example?.reason}
                    </div>
                  </div>
                  <button className="p-2 text-gray-400 hover:text-gray-600 ocean-transition">
                    <Icon name="ExternalLink" size={16} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="mt-6 flex items-center justify-between text-sm text-gray-500">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-green-600 rounded"></div>
              <span>&gt;85% Accuracy</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-yellow-400 rounded"></div>
              <span>50-85% Accuracy</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-red-400 rounded"></div>
              <span>&lt;50% Accuracy</span>
            </div>
          </div>
          <div className="text-xs">
            Last updated: {new Date()?.toLocaleDateString('en-US', { 
              year: 'numeric', 
              month: 'short', 
              day: 'numeric',
              hour: '2-digit',
              minute: '2-digit'
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ConfusionMatrix;