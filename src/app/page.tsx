'use client'

import { ChevronDown } from 'lucide-react'
import Conversations from '../components/Conversations'

export default function Home() {
  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <div className="w-64 bg-white border-r border-gray-200 h-screen p-6">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-900">Insurge AI</h1>
        </div>
        <nav className="space-y-2">
          <button className="w-full text-left px-4 py-3 rounded-lg bg-blue-50 text-blue-700 font-medium transition-colors">
            Conversations
          </button>
          <button className="w-full text-left px-4 py-3 rounded-lg text-gray-600 hover:text-gray-900 hover:bg-gray-50 transition-colors">
            Credit Usage
          </button>
          <button className="w-full text-left px-4 py-3 rounded-lg text-gray-600 hover:text-gray-900 hover:bg-gray-50 transition-colors">
            Analytics
          </button>
          <button className="w-full text-left px-4 py-3 rounded-lg text-gray-600 hover:text-gray-900 hover:bg-gray-50 transition-colors">
            Tool Connections
          </button>
          <button className="w-full text-left px-4 py-3 rounded-lg text-gray-600 hover:text-gray-900 hover:bg-gray-50 transition-colors">
            Knowledge Base
          </button>
        </nav>
      </div>
      
      {/* Main Content */}
      <main className="flex-1 p-8 overflow-y-auto">
        <div className="space-y-8">
          {/* Conversations Section */}
          <Conversations />

          {/* Credit Usage Section */}
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-6">Credit Usage</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-gray-50 rounded-lg p-4">
                <h3 className="text-sm font-medium text-gray-600 mb-2">AI Usage</h3>
                <div className="flex items-baseline space-x-1">
                  <span className="text-2xl font-bold text-gray-900">72,000</span>
                  <span className="text-gray-500">/</span>
                  <span className="text-lg text-gray-500">100,000</span>
                </div>
              </div>
              <div className="bg-gray-50 rounded-lg p-4">
                <h3 className="text-sm font-medium text-gray-600 mb-2">STT Usage</h3>
                <div className="flex items-baseline space-x-1">
                  <span className="text-2xl font-bold text-gray-900">350</span>
                  <span className="text-sm text-gray-500">min</span>
                </div>
              </div>
              <div className="bg-gray-50 rounded-lg p-4">
                <h3 className="text-sm font-medium text-gray-600 mb-2">TTS Usage</h3>
                <div className="flex items-baseline space-x-1">
                  <span className="text-2xl font-bold text-gray-900">480,000</span>
                  <span className="text-gray-500">/</span>
                  <span className="text-lg text-gray-500">1,000,000</span>
                </div>
              </div>
            </div>
          </div>

          {/* Analytics Section */}
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-6">Analytics</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-gray-50 rounded-lg p-4">
                <h3 className="text-sm font-medium text-gray-600 mb-2">Total Conversations</h3>
                <div className="text-2xl font-bold text-gray-900">2,145</div>
              </div>
              <div className="bg-gray-50 rounded-lg p-4">
                <h3 className="text-sm font-medium text-gray-600 mb-2">Slides Shown</h3>
                <div className="text-2xl font-bold text-gray-900">4,120</div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
