'use client'

interface UsageCard {
  title: string
  usage: string
  total?: string
  unit?: string
}

const usageCards: UsageCard[] = [
  {
    title: 'AI Usage',
    usage: '72,000',
    total: '100,000',
  },
  {
    title: 'STT Usage',
    usage: '350',
    unit: 'min',
  },
  {
    title: 'TTS Usage',
    usage: '480,000',
    total: '1,000,000',
  },
]

export default function CreditUsage() {
  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6">
      <h2 className="text-xl font-semibold text-gray-900 mb-6">Credit Usage</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {usageCards.map((card, index) => (
          <div key={index} className="bg-gray-50 rounded-lg p-4">
            <h3 className="text-sm font-medium text-gray-600 mb-2">{card.title}</h3>
            <div className="flex items-baseline space-x-1">
              <span className="text-2xl font-bold text-gray-900">{card.usage}</span>
              {card.total && (
                <>
                  <span className="text-gray-500">/</span>
                  <span className="text-lg text-gray-500">{card.total}</span>
                </>
              )}
              {card.unit && (
                <span className="text-sm text-gray-500">{card.unit}</span>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
