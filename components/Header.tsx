
import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Header: React.FC = () => {
  const { user, logout } = useAuth();

  return (
    <header className="bg-brand-surface shadow-md">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center space-x-3">
            <svg
              className="w-8 h-8 text-brand-primary"
              xmlns="http://www.w.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M15 21v-1a6 6 0 00-5.197-5.977M9 1C5.686 1 3 3.686 3 7s2.686 6 6 6 6-2.686 6-6-2.686-6-6-6z"
              />
            </svg>
            <span className="text-xl font-bold text-brand-text-primary">
              User Management Portal
            </span>
          </Link>
          {user && (
            <div className="flex items-center space-x-4">
              <span className="text-sm text-brand-text-secondary hidden sm:block">
                Logged in as: <span className="font-medium text-brand-text-primary">{user.role}</span>
              </span>
              <button
                onClick={logout}
                className="py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-brand-primary hover:bg-brand-secondary focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-accent transition-colors duration-300"
              >
                Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
