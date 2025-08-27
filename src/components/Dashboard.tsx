'use client'

import Sidebar from './Sidebar'
import Conversations from './Conversations'
import CreditUsage from './CreditUsage'
import Analytics from './Analytics'

export default function Dashboard() {
  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar />
      
      <main className="flex-1 p-8 overflow-y-auto">
        <div className="space-y-8">
          <Conversations />
          <CreditUsage />
          <Analytics />
        </div>
      </main>
    </div>
  )
}
