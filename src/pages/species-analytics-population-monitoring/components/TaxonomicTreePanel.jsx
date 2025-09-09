import React, { useState, useMemo } from 'react';
import Icon from '../../../components/AppIcon';

const TaxonomicTreePanel = ({ onSpeciesFilter, selectedSpecies = [] }) => {
  const [expandedNodes, setExpandedNodes] = useState(new Set(['animalia', 'chordata', 'actinopterygii']));
  const [searchTerm, setSearchTerm] = useState('');

  // Mock taxonomic data with species counts and threat status
  const taxonomicData = useMemo(() => ({
    animalia: {
      name: 'Animalia',
      count: 2847,
      children: {
        chordata: {
          name: 'Chordata',
          count: 1923,
          children: {
            actinopterygii: {
              name: 'Actinopterygii',
              count: 1456,
              children: {
                cypriniformes: {
                  name: 'Cypriniformes',
                  count: 892,
                  threatStatus: 'vulnerable',
                  children: {
                    'labeo-rohita': {
                      name: 'Labeo rohita',
                      commonName: 'Rohu',
                      count: 234,
                      threatStatus: 'vulnerable',
                      trend: -12.5
                    },
                    'catla-catla': {
                      name: 'Catla catla',
                      commonName: 'Catla',
                      count: 189,
                      threatStatus: 'near-threatened',
                      trend: -8.3
                    }
                  }
                },
                clupeiformes: {
                  name: 'Clupeiformes',
                  count: 324,
                  threatStatus: 'stable',
                  children: {
                    'tenualosa-ilisha': {
                      name: 'Tenualosa ilisha',
                      commonName: 'Hilsa',
                      count: 156,
                      threatStatus: 'stable',
                      trend: 5.2
                    }
                  }
                }
              }
            },
            mammalia: {
              name: 'Mammalia',
              count: 234,
              children: {
                cetacea: {
                  name: 'Cetacea',
                  count: 89,
                  threatStatus: 'endangered',
                  children: {
                    'platanista-gangetica': {
                      name: 'Platanista gangetica',
                      commonName: 'Ganges River Dolphin',
                      count: 12,
                      threatStatus: 'endangered',
                      trend: 2.1
                    }
                  }
                }
              }
            }
          }
        },
        mollusca: {
          name: 'Mollusca',
          count: 567,
          children: {
            gastropoda: {
              name: 'Gastropoda',
              count: 423,
              threatStatus: 'stable'
            }
          }
        }
      }
    }
  }), []);

  const toggleNode = (nodeId) => {
    const newExpanded = new Set(expandedNodes);
    if (newExpanded?.has(nodeId)) {
      newExpanded?.delete(nodeId);
    } else {
      newExpanded?.add(nodeId);
    }
    setExpandedNodes(newExpanded);
  };

  const getThreatStatusColor = (status) => {
    switch (status) {
      case 'endangered': return 'text-red-600 bg-red-50';
      case 'vulnerable': return 'text-orange-600 bg-orange-50';
      case 'near-threatened': return 'text-yellow-600 bg-yellow-50';
      case 'stable': return 'text-green-600 bg-green-50';
      default: return 'text-gray-600 bg-gray-50';
    }
  };

  const getTrendIcon = (trend) => {
    if (trend > 0) return { name: 'TrendingUp', color: 'text-green-600' };
    if (trend < 0) return { name: 'TrendingDown', color: 'text-red-600' };
    return { name: 'Minus', color: 'text-gray-600' };
  };

  const renderNode = (nodeId, nodeData, level = 0) => {
    const isExpanded = expandedNodes?.has(nodeId);
    const hasChildren = nodeData?.children && Object.keys(nodeData?.children)?.length > 0;
    const isSelected = selectedSpecies?.includes(nodeId);
    const isSpecies = !hasChildren;

    if (searchTerm && !nodeData?.name?.toLowerCase()?.includes(searchTerm?.toLowerCase()) && 
        !nodeData?.commonName?.toLowerCase()?.includes(searchTerm?.toLowerCase())) {
      return null;
    }

    return (
      <div key={nodeId} className="select-none">
        <div 
          className={`flex items-center gap-2 py-2 px-3 rounded-lg cursor-pointer transition-colors ${
            isSelected ? 'bg-primary/10 border border-primary/20' : 'hover:bg-gray-50'
          }`}
          style={{ paddingLeft: `${12 + level * 16}px` }}
          onClick={() => {
            if (hasChildren) {
              toggleNode(nodeId);
            } else {
              onSpeciesFilter(nodeId, nodeData);
            }
          }}
        >
          {hasChildren && (
            <Icon 
              name={isExpanded ? 'ChevronDown' : 'ChevronRight'} 
              size={16} 
              className="text-gray-400 flex-shrink-0"
            />
          )}
          
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2">
              <span className={`font-medium text-sm ${isSpecies ? 'text-gray-900' : 'text-gray-700'}`}>
                {nodeData?.name}
              </span>
              {nodeData?.commonName && (
                <span className="text-xs text-gray-500 italic">
                  ({nodeData?.commonName})
                </span>
              )}
            </div>
            
            <div className="flex items-center gap-2 mt-1">
              <span className="text-xs text-gray-500">
                {nodeData?.count} observations
              </span>
              
              {nodeData?.threatStatus && (
                <span className={`text-xs px-2 py-0.5 rounded-full ${getThreatStatusColor(nodeData?.threatStatus)}`}>
                  {nodeData?.threatStatus}
                </span>
              )}
              
              {nodeData?.trend !== undefined && (
                <div className="flex items-center gap-1">
                  <Icon 
                    name={getTrendIcon(nodeData?.trend)?.name} 
                    size={12} 
                    className={getTrendIcon(nodeData?.trend)?.color}
                  />
                  <span className={`text-xs ${getTrendIcon(nodeData?.trend)?.color}`}>
                    {Math.abs(nodeData?.trend)}%
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>
        {hasChildren && isExpanded && (
          <div className="mt-1">
            {Object.entries(nodeData?.children)?.map(([childId, childData]) =>
              renderNode(childId, childData, level + 1)
            )}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="bg-white rounded-lg border border-gray-200 shadow-md h-full flex flex-col">
      <div className="p-4 border-b border-gray-200">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-lg font-semibold text-gray-900">Taxonomic Tree</h3>
          <Icon name="TreePine" size={20} className="text-primary" />
        </div>
        
        <div className="relative">
          <Icon name="Search" size={16} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search species..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e?.target?.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
          />
        </div>
      </div>
      <div className="flex-1 overflow-y-auto p-2">
        {Object.entries(taxonomicData)?.map(([nodeId, nodeData]) =>
          renderNode(nodeId, nodeData)
        )}
      </div>
      <div className="p-4 border-t border-gray-200 bg-gray-50">
        <div className="text-xs text-gray-600">
          <div className="flex justify-between mb-1">
            <span>Total Species:</span>
            <span className="font-medium">2,847</span>
          </div>
          <div className="flex justify-between">
            <span>Selected:</span>
            <span className="font-medium text-primary">{selectedSpecies?.length}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TaxonomicTreePanel;