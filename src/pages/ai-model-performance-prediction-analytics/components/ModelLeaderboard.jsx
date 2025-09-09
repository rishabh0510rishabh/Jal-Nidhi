import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';

const ModelLeaderboard = () => {
  const [expandedModel, setExpandedModel] = useState(null);

  const models = [
    {
      id: 1,
      name: "DeepFish-CNN-v3.2",
      accuracy: 94.7,
      precision: 92.3,
      recall: 96.1,
      f1Score: 94.2,
      rank: 1,
      status: "production",
      lastTrained: "2025-01-08",
      hyperparameters: {
        learningRate: 0.001,
        batchSize: 32,
        epochs: 150,
        dropout: 0.3
      },
      trainingData: "15,000 species images"
    },
    {
      id: 2,
      name: "MarineNet-ResNet50",
      accuracy: 91.2,
      precision: 89.8,
      recall: 93.4,
      f1Score: 91.6,
      rank: 2,
      status: "testing",
      lastTrained: "2025-01-07",
      hyperparameters: {
        learningRate: 0.0005,
        batchSize: 64,
        epochs: 200,
        dropout: 0.2
      },
      trainingData: "12,500 species images"
    },
    {
      id: 3,
      name: "OceanAI-Transformer",
      accuracy: 88.9,
      precision: 87.1,
      recall: 90.8,
      f1Score: 88.9,
      rank: 3,
      status: "development",
      lastTrained: "2025-01-06",
      hyperparameters: {
        learningRate: 0.0001,
        batchSize: 16,
        epochs: 100,
        dropout: 0.4
      },
      trainingData: "18,000 species images"
    },
    {
      id: 4,
      name: "BioDiversity-YOLO",
      accuracy: 85.3,
      precision: 83.7,
      recall: 87.2,
      f1Score: 85.4,
      rank: 4,
      status: "archived",
      lastTrained: "2025-01-05",
      hyperparameters: {
        learningRate: 0.002,
        batchSize: 48,
        epochs: 120,
        dropout: 0.25
      },
      trainingData: "10,000 species images"
    }
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'production': return 'bg-green-100 text-green-800';
      case 'testing': return 'bg-yellow-100 text-yellow-800';
      case 'development': return 'bg-blue-100 text-blue-800';
      case 'archived': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getRankIcon = (rank) => {
    if (rank === 1) return { icon: 'Trophy', color: 'text-yellow-500' };
    if (rank === 2) return { icon: 'Medal', color: 'text-gray-400' };
    if (rank === 3) return { icon: 'Award', color: 'text-amber-600' };
    return { icon: 'Hash', color: 'text-gray-500' };
  };

  return (
    <div className="bg-white rounded-lg ocean-shadow">
      <div className="p-6 border-b border-gray-200">
        <h3 className="text-lg font-semibold text-gray-900 flex items-center">
          <Icon name="BarChart3" size={20} className="mr-2" />
          Model Leaderboard
        </h3>
      </div>
      <div className="divide-y divide-gray-200">
        {models?.map((model) => {
          const rankInfo = getRankIcon(model?.rank);
          const isExpanded = expandedModel === model?.id;
          
          return (
            <div key={model?.id} className="p-4">
              <div 
                className="flex items-center justify-between cursor-pointer"
                onClick={() => setExpandedModel(isExpanded ? null : model?.id)}
              >
                <div className="flex items-center space-x-3">
                  <Icon name={rankInfo?.icon} size={20} className={rankInfo?.color} />
                  <div>
                    <h4 className="font-medium text-gray-900">{model?.name}</h4>
                    <div className="flex items-center space-x-2 mt-1">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(model?.status)}`}>
                        {model?.status}
                      </span>
                      <span className="text-xs text-gray-500">
                        Last trained: {model?.lastTrained}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="text-right">
                    <div className="text-lg font-bold text-gray-900">{model?.accuracy}%</div>
                    <div className="text-xs text-gray-500">Accuracy</div>
                  </div>
                  <Icon 
                    name={isExpanded ? "ChevronUp" : "ChevronDown"} 
                    size={16} 
                    className="text-gray-400" 
                  />
                </div>
              </div>
              {isExpanded && (
                <div className="mt-4 pt-4 border-t border-gray-100">
                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-600">Precision:</span>
                        <span className="text-sm font-medium">{model?.precision}%</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-600">Recall:</span>
                        <span className="text-sm font-medium">{model?.recall}%</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-600">F1-Score:</span>
                        <span className="text-sm font-medium">{model?.f1Score}%</span>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-600">Learning Rate:</span>
                        <span className="text-sm font-medium">{model?.hyperparameters?.learningRate}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-600">Batch Size:</span>
                        <span className="text-sm font-medium">{model?.hyperparameters?.batchSize}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-600">Epochs:</span>
                        <span className="text-sm font-medium">{model?.hyperparameters?.epochs}</span>
                      </div>
                    </div>
                  </div>
                  <div className="text-sm text-gray-600">
                    <span className="font-medium">Training Data:</span> {model?.trainingData}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ModelLeaderboard;