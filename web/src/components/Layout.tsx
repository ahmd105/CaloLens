import React from 'react';
import { Home, Scan, User, Activity } from 'lucide-react';

interface LayoutProps {
  children: React.ReactNode;
  activeTab: 'home' | 'scan' | 'profile';
  onTabChange: (tab: 'home' | 'scan' | 'profile') => void;
}

export const Layout: React.FC<LayoutProps> = ({ children, activeTab, onTabChange }) => {
  return (
    <div className="min-h-screen bg-bg text-text pb-20">
      <main className="max-w-md mx-auto min-h-screen relative">
        {children}
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-surface/90 backdrop-blur-lg border-t border-border z-50">
        <div className="max-w-md mx-auto flex justify-around items-center p-4">
          <button
            onClick={() => onTabChange('home')}
            className={`flex flex-col items-center gap-1 transition-colors ${
              activeTab === 'home' ? 'text-primary' : 'text-text-muted'
            }`}
          >
            <Home size={24} />
            <span className="text-xs font-medium">Home</span>
          </button>

          <button
            onClick={() => onTabChange('scan')}
            className="relative -top-6 bg-primary text-bg p-4 rounded-full shadow-glow hover:scale-105 transition-transform"
          >
            <Scan size={28} strokeWidth={2.5} />
          </button>

          <button
            onClick={() => onTabChange('profile')}
            className={`flex flex-col items-center gap-1 transition-colors ${
              activeTab === 'profile' ? 'text-primary' : 'text-text-muted'
            }`}
          >
            <User size={24} />
            <span className="text-xs font-medium">Profile</span>
          </button>
        </div>
      </nav>
    </div>
  );
};
