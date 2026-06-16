import React from 'react'
import { Activity, Users, Plus, Clock } from 'lucide-react'

interface BottomNavProps {
  activeTab: 'sessions' | 'clients' | 'log' | 'history'
  onTabChange: (tab: 'sessions' | 'clients' | 'log' | 'history') => void
}

const tabs = [
  { id: 'sessions' as const, label: 'Sessions', icon: Activity },
  { id: 'clients' as const, label: 'Clients', icon: Users },
  { id: 'log' as const, label: 'Log', icon: Plus },
  { id: 'history' as const, label: 'History', icon: Clock },
]

export function BottomNav({ activeTab, onTabChange }: BottomNavProps) {
  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 safe-area">
      <div className="flex justify-around items-stretch">
        {tabs.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            onClick={() => onTabChange(id)}
            className={`flex-1 flex flex-col items-center justify-center py-3 px-4 transition-colors ${
              activeTab === id
                ? 'text-blue-600 border-t-2 border-blue-600'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            <Icon size={24} className="mb-1" />
            <span className="text-xs font-medium">{label}</span>
          </button>
        ))}
      </div>
    </nav>
  )
}
