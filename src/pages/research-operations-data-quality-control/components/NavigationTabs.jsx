import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import Icon from '../../../components/AppIcon';

const NavigationTabs = () => {
  const location = useLocation();
  
  const navigationItems = [
    {
      path: '/ganga-health-overview',
      name: 'Ganga Health',
      icon: 'Waves',
      description: 'Ganga ecosystem monitoring'
    },
    {
      path: '/species-analytics-population-monitoring',
      name: 'Species Analytics',
      icon: 'Fish',
      description: 'Population monitoring & trends'
    },
    {
      path: '/research-operations-data-quality-control',
      name: 'Operations & Quality',
      icon: 'Settings',
      description: 'Data quality & system monitoring'
    },
    {
      path: '/model-performance-prediction-analytics',
      name: 'Performance',
      icon: 'Brain',
      description: 'Model analytics & predictions'
    }
  ];

  return (
    <div className="bg-white border-b border-gray-200">
      <div className="px-6">
        <nav className="flex space-x-8">
          {navigationItems?.map((item) => {
            const isActive = location?.pathname === item?.path;
            return (
              <Link
                key={item?.path}
                to={item?.path}
                className={`flex items-center space-x-2 py-4 px-2 border-b-2 font-medium text-sm transition-colors ${
                  isActive
                    ? 'border-primary text-primary' :'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                <Icon
                  name={item?.icon}
                  size={18}
                  className={isActive ? 'text-primary' : 'text-gray-400'}
                />
                <div className="flex flex-col">
                  <span>{item?.name}</span>
                  <span className="text-xs text-gray-400 hidden lg:block">{item?.description}</span>
                </div>
              </Link>
            );
          })}
        </nav>
      </div>
    </div>
  );
};

export default NavigationTabs;