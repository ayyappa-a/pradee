'use client';

import { useState, useEffect } from 'react';
import { useAuth, useUser } from '@clerk/nextjs';
import { Heart, Settings, LogOut, Menu, X } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import ChatInterface from '@/components/chat/ChatInterface';

export default function DashboardPage() {
  const { signOut } = useAuth();
  const { user } = useUser();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [lastActivity, setLastActivity] = useState<Date>(new Date());

  useEffect(() => {
    // Track user activity for inactivity detection
    const handleActivity = () => {
      setLastActivity(new Date());
    };

    window.addEventListener('mousedown', handleActivity);
    window.addEventListener('keydown', handleActivity);

    return () => {
      window.removeEventListener('mousedown', handleActivity);
      window.removeEventListener('keydown', handleActivity);
    };
  }, []);

  return (
    <div className="min-h-screen bg-background flex">
      {/* Sidebar */}
      <div
        className={`border-r border-white border-opacity-5 bg-surface transition-all duration-300 ${
          sidebarOpen ? 'w-64' : 'w-0'
        } overflow-hidden`}
      >
        <div className="h-full flex flex-col p-6 space-y-8">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <Heart className="w-5 h-5 text-primary-accent" />
            <span className="font-bold gradient-text text-lg">Sahay</span>
          </div>

          {/* Navigation */}
          <nav className="space-y-2 flex-1">
            {[
              { label: 'Chat', href: '/app/chat', icon: '💬' },
              { label: 'Reflections', href: '/app/reflections', icon: '📓' },
              { label: 'Insights', href: '/app/insights', icon: '✨' },
              { label: 'Care Circle', href: '/app/care-circle', icon: '👥' },
              { label: 'Resources', href: '/app/resources', icon: '🗺️' },
            ].map((item) => (
              <Link key={item.href} href={item.href}>
                <div className="px-4 py-2 rounded-lg hover:bg-white hover:bg-opacity-5 transition cursor-pointer text-text-secondary hover:text-text-primary">
                  <span className="mr-2">{item.icon}</span>
                  {item.label}
                </div>
              </Link>
            ))}
          </nav>

          {/* Footer */}
          <div className="space-y-2 border-t border-white border-opacity-10 pt-4">
            <div className="privacy-badge justify-center w-full">
              <span className="text-xs">Your data is private</span>
            </div>
            <Link href="/app/settings">
              <Button variant="ghost" size="sm" className="w-full justify-start">
                <Settings className="w-4 h-4 mr-2" /> Settings
              </Button>
            </Link>
            <button
              onClick={() => signOut()}
              className="w-full px-4 py-2 rounded-lg hover:bg-white hover:bg-opacity-5 transition text-text-secondary hover:text-text-primary flex items-center gap-2 text-sm"
            >
              <LogOut className="w-4 h-4" /> Sign Out
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <div className="border-b border-white border-opacity-5 bg-surface backdrop-blur-xl px-6 py-4 flex items-center justify-between sticky top-0 z-40">
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="p-2 hover:bg-white hover:bg-opacity-5 rounded-lg transition"
          >
            {sidebarOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>

          <div className="flex-1 text-center">
            <h1 className="text-lg font-semibold">Welcome back, {user?.firstName || 'Friend'}</h1>
          </div>

          <div className="w-8 h-8 rounded-full bg-primary-accent" />
        </div>

        {/* Content Area */}
        <div className="flex-1 overflow-auto">
          <ChatInterface />
        </div>
      </div>
    </div>
  );
}
