import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Icon from '../AppIcon';
import Button from './Button';

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  const navigationItems = [
    {
      label: 'Ganga Overview',
      path: '/ganga-health-overview',
      icon: 'Waves',
      description: 'Real-time Ganga monitoring'
    },
    {
      label: 'Species Analytics',
      path: '/species-analytics-population-monitoring',
      icon: 'Fish',
      description: 'Population monitoring & analysis'
    },
    {
      label: 'Performance',
      path: '/model-performance-prediction-analytics',
      icon: 'Brain',
      description: 'Model validation & predictions'
    },
    {
      label: 'Operations',
      path: '/research-operations-data-quality-control',
      icon: 'Settings',
      description: 'Data quality & system control'
    }
  ];

  const isActivePath = (path) => {
    if (location.pathname === '/' && path === '/research-operations-data-quality-control') {
      return true;
    }
    return location.pathname === path;
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-card border-b border-border shadow-md">
      <div className="flex items-center justify-between h-16 px-4 sm:px-6">
        {/* Logo Section */}
        <div className="flex items-center space-x-3">
          <div className="flex items-center justify-center w-10 h-10 bg-primary rounded-lg">
            <Icon name="Waves" size={24} color="white" />
          </div>
          <div className="hidden sm:block">
            <h1 className="text-xl font-semibold text-foreground">Jal Nidhi</h1>
            <p className="text-xs text-muted-foreground">Water Research Platform</p>
          </div>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center space-x-1">
          {navigationItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`group relative px-4 py-2 rounded-lg transition-colors ${
                isActivePath(item.path)
                  ? 'bg-primary text-primary-foreground'
                  : 'text-foreground hover:bg-muted hover:text-foreground'
              }`}
            >
              <div className="flex items-center space-x-2">
                <Icon
                  name={item.icon}
                  size={18}
                  color="currentColor"
                />
                <span className="text-sm font-medium">{item.label}</span>
              </div>
              
              {/* Tooltip */}
              <div className="absolute top-full left-1/2 transform -translate-x-1/2 mt-2 px-3 py-2 bg-popover text-popover-foreground text-xs rounded-md shadow-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-10">
                {item.description}
                <div className="absolute -top-1 left-1/2 transform -translate-x-1/2 w-2 h-2 bg-popover rotate-45"></div>
              </div>
            </Link>
          ))}
        </nav>

        {/* Status Indicator & Mobile Menu Button */}
        <div className="flex items-center space-x-4">
          {/* Real-time Status Indicator */}
          <div className="hidden md:flex items-center space-x-2 px-3 py-1 bg-success/10 rounded-full">
            <div className="w-2 h-2 bg-success rounded-full animate-pulse-ocean"></div>
            <span className="text-xs font-medium text-success">Live Data</span>
          </div>

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="icon"
            onClick={toggleMobileMenu}
            className="lg:hidden"
            iconName={isMobileMenuOpen ? 'X' : 'Menu'}
            iconSize={20}
          >
            <span className="sr-only">Toggle menu</span>
          </Button>
        </div>
      </div>
      {/* Mobile Navigation Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-card border-t border-border">
          <nav className="px-4 py-4 space-y-2">
            {navigationItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setIsMobileMenuOpen(false)}
                className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
                  isActivePath(item.path)
                    ? 'bg-primary text-primary-foreground'
                    : 'text-foreground hover:bg-muted'
                }`}
              >
                <Icon
                  name={item.icon}
                  size={20}
                  color="currentColor"
                />
                <div>
                  <div className="font-medium">{item.label}</div>
                  <div className="text-xs opacity-70">{item.description}</div>
                </div>
              </Link>
            ))}
            
            {/* Mobile Status Indicator */}
            <div className="flex items-center justify-center space-x-2 px-4 py-3 mt-4 bg-success/10 rounded-lg">
              <div className="w-2 h-2 bg-success rounded-full animate-pulse-ocean"></div>
              <span className="text-sm font-medium text-success">Live Data Connection Active</span>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;