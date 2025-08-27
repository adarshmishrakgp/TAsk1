'use client'

interface AnalyticsCard {
  title: string
  value: string
}

const analyticsCards: AnalyticsCard[] = [
  {
    title: 'Total Conversations',
    value: '2,145',
  },
  {
    title: 'Slides Shown',
    value: '4,120',
  },
]

export default function Analytics() {
  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6">
      <h2 className="text-xl font-semibold text-gray-900 mb-6">Analytics</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {analyticsCards.map((card, index) => (
          <div key={index} className="bg-gray-50 rounded-lg p-4">
            <h3 className="text-sm font-medium text-gray-600 mb-2">{card.title}</h3>
            <div className="text-2xl font-bold text-gray-900">{card.value}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
