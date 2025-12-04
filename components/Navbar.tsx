import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { BusFront, User, LogOut, Ticket, Menu } from 'lucide-react';
import { getCurrentUser, logoutUser } from '../services/storage';

interface NavbarProps {
  onOpenAuth: () => void;
  refreshKey: number; // Used to force re-render on login/logout
}

const Navbar: React.FC<NavbarProps> = ({ onOpenAuth, refreshKey }) => {
  const navigate = useNavigate();
  const user = getCurrentUser();

  const handleLogout = () => {
    logoutUser();
    navigate('/');
    // We rely on parent state update or window reload to refresh UI, 
    // but in SPA `refreshKey` prop change does the trick locally
    window.location.reload(); 
  };

  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="flex-shrink-0 flex items-center gap-2">
              <div className="bg-indigo-600 p-2 rounded-lg">
                <BusFront className="h-6 w-6 text-white" />
              </div>
              <span className="font-bold text-xl text-indigo-900 tracking-tight">YatraConnect</span>
            </Link>
          </div>

          <div className="flex items-center gap-4">
            {user ? (
              <>
                <Link 
                  to="/bookings" 
                  className="hidden md:flex items-center gap-2 text-gray-600 hover:text-indigo-600 px-3 py-2 rounded-md text-sm font-medium transition-colors"
                >
                  <Ticket className="h-4 w-4" />
                  My Bookings
                </Link>
                <div className="flex items-center gap-3 pl-4 border-l border-gray-200">
                  <div className="flex flex-col text-right hidden sm:block">
                    <span className="text-xs text-gray-500">Welcome,</span>
                    <span className="text-sm font-semibold text-gray-800">{user.name}</span>
                  </div>
                  <button 
                    onClick={handleLogout}
                    className="p-2 text-gray-500 hover:text-red-600 hover:bg-red-50 rounded-full transition-colors"
                    title="Logout"
                  >
                    <LogOut className="h-5 w-5" />
                  </button>
                </div>
              </>
            ) : (
              <button 
                onClick={onOpenAuth}
                className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2 rounded-full text-sm font-medium transition-all shadow-md hover:shadow-lg"
              >
                <User className="h-4 w-4" />
                Login / Signup
              </button>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
