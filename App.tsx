import React, { useState, useEffect } from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import AuthModal from './components/AuthModal';
import { getCurrentUser } from './services/storage';

// Pages
import HomePage from './pages/HomePage';
import MyBookingsPage from './pages/MyBookingsPage';

const App: React.FC = () => {
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [userKey, setUserKey] = useState(0); // Hack to refresh navbar on login

  const handleAuthSuccess = () => {
    setUserKey(prev => prev + 1);
  };

  return (
    <HashRouter>
      <div className="min-h-screen flex flex-col bg-gray-50">
        <Navbar onOpenAuth={() => setIsAuthOpen(true)} refreshKey={userKey} />
        
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<HomePage onOpenAuth={() => setIsAuthOpen(true)} />} />
            <Route path="/bookings" element={<MyBookingsPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>

        <footer className="bg-gray-900 text-white py-8">
           <div className="max-w-7xl mx-auto px-4 text-center">
             <p className="text-gray-400 mb-2">© 2025 YatraConnect. All rights reserved.</p>
             <p className="text-xs text-gray-600">Premium Bus Reservation System with AI Insights</p>
           </div>
        </footer>

        <AuthModal 
          isOpen={isAuthOpen} 
          onClose={() => setIsAuthOpen(false)}
          onSuccess={handleAuthSuccess}
        />
      </div>
    </HashRouter>
  );
};

export default App;
