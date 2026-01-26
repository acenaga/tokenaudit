"use client";

import React, { useState } from 'react';
import { DollarSign, Users, Bell, Search } from 'lucide-react';

import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import ExecutiveView from '@/components/app/executive-view';
import AdminView from '@/components/app/admin-view';
import AlertsView from '@/components/app/alerts-view';
import { pendingRequests } from '@/lib/data';
import { cn } from '@/lib/utils';

type View = 'executive' | 'admin' | 'alerts';

const viewTitles: Record<View, string> = {
  executive: 'Executive Dashboard',
  admin: 'Quota Management',
  alerts: 'Amplification Requests'
};

export default function OliviaGeniusDashboard() {
  const [activeView, setActiveView] = useState<View>('executive');

  const NavButton = ({ view, icon: Icon, label }: { view: View, icon: React.ElementType, label: string }) => (
    <Button
      variant={activeView === view ? 'secondary' : 'ghost'}
      className={cn(
        "w-full justify-start space-x-3 text-sm font-medium",
        activeView === view ? 'bg-cyan-50 text-cyan-700 dark:bg-cyan-900/50 dark:text-cyan-300' : 'text-muted-foreground hover:bg-gray-50 dark:hover:bg-muted/50'
      )}
      onClick={() => setActiveView(view)}
    >
      <Icon className="h-5 w-5" />
      <span>{label}</span>
      {view === 'alerts' && pendingRequests.length > 0 && (
        <span className="ml-auto bg-destructive text-destructive-foreground text-xs px-2 py-0.5 rounded-full">
          {pendingRequests.length}
        </span>
      )}
    </Button>
  );

  return (
    <div className="min-h-screen bg-background">
      <aside className="fixed left-0 top-0 hidden h-full w-64 bg-card border-r z-40 md:block">
        <div className="p-4 border-b">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-br from-primary to-cyan-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">O</span>
            </div>
            <div>
              <h1 className="font-bold text-foreground">OLIVIA GENIUS</h1>
              <p className="text-xs text-muted-foreground">Financial Control</p>
            </div>
          </div>
        </div>
        
        <nav className="p-4 space-y-1">
          <NavButton view="executive" icon={DollarSign} label="Executive View" />
          <NavButton view="admin" icon={Users} label="Quota Management" />
          <NavButton view="alerts" icon={Bell} label="Requests" />
        </nav>
      </aside>

      <main className="md:ml-64 p-4 sm:p-6 lg:p-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl font-bold text-foreground">
              {viewTitles[activeView]}
            </h2>
            <p className="text-muted-foreground mt-1">January 2026</p>
          </div>
          <div className="flex items-center space-x-4">
            <div className="relative">
              <Search className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
              <Input 
                type="text" 
                placeholder="Search..." 
                className="pl-10 pr-4 py-2 w-48 sm:w-64"
              />
            </div>
          </div>
        </div>

        {activeView === 'executive' && <ExecutiveView />}
        {activeView === 'admin' && <AdminView />}
        {activeView === 'alerts' && <AlertsView />}
      </main>
    </div>
  );
}
