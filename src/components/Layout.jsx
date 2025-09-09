import React from 'react';
import { Outlet } from 'react-router-dom';
import Header from './ui/Header';

const Layout = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <main className="pt-16">
        <Outlet />
      </main>
    </div>
  );
};

export default Layout;