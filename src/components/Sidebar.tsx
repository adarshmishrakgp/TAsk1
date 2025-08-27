'use client'

import { useState } from 'react'

interface NavItem {
  id: string
  label: string
  isActive?: boolean
}

const navItems: NavItem[] = [
  { id: 'conversations', label: 'Conversations', isActive: true },
  { id: 'credit-usage', label: 'Credit Usage' },
  { id: 'analytics', label: 'Analytics' },
  { id: 'tool-connections', label: 'Tool Connections' },
  { id: 'knowledge-base', label: 'Knowledge Base' },
]

export default function Sidebar() {
  const [activeItem, setActiveItem] = useState('conversations')

  return (
    <div className="w-64 bg-white border-r border-gray-200 h-screen p-6">
      {/* Logo */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Insurge AI</h1>
      </div>

      {/* Navigation */}
      <nav className="space-y-2">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveItem(item.id)}
            className={`w-full text-left px-4 py-3 rounded-lg transition-colors ${
              activeItem === item.id
                ? 'bg-blue-50 text-blue-700 font-medium'
                : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
            }`}
          >
            {item.label}
          </button>
        ))}
      </nav>
    </div>
  )
}
