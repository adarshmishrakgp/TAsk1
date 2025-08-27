'use client'

import { ChevronDown } from 'lucide-react'
import { useState, useRef, useEffect, useMemo } from 'react'

interface Conversation {
  userId: string
  agent: string
  dateTime: string // human readable
  date: Date       // parsed for filtering
}

// Demo data updated so filtering shows results in recent ranges
const baseConversations: Conversation[] = [
  {
    userId: '1234',
    agent: 'Real Estate Agent',
    dateTime: '26 Aug 2025 14:23',
    date: new Date('2025-08-26T14:23:00Z'),
  },
  {
    userId: '5678',
    agent: 'SaaS Demo Agent',
    dateTime: '22 Aug 2025 11:05',
    date: new Date('2025-08-22T11:05:00Z'),
  },
]

type RangeOption = { label: string; value: string; days?: number }

const RANGE_OPTIONS: RangeOption[] = [
  { label: 'Last 24 hours', value: '24h', days: 1 },
  { label: 'Last 7 days', value: '7d', days: 7 },
  { label: 'Last 30 days', value: '30d', days: 30 },
  { label: 'All time', value: 'all' },
]

export default function Conversations() {
  const [open, setOpen] = useState(false)
  const [range, setRange] = useState<RangeOption>(RANGE_OPTIONS[1]) // default 7d
  const containerRef = useRef<HTMLDivElement | null>(null)

  // Close on outside click / escape
  useEffect(() => {
    function handle(e: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false)
      }
    }
    function handleKey(e: KeyboardEvent) {
      if (e.key === 'Escape') setOpen(false)
    }
    if (open) {
      window.addEventListener('mousedown', handle)
      window.addEventListener('keydown', handleKey)
    }
    return () => {
      window.removeEventListener('mousedown', handle)
      window.removeEventListener('keydown', handleKey)
    }
  }, [open])

  const filtered = useMemo(() => {
    if (range.value === 'all') return baseConversations
    const now = new Date()
    const cutoff = new Date(now.getTime() - (range.days ?? 0) * 24 * 60 * 60 * 1000)
    return baseConversations.filter(c => c.date >= cutoff)
  }, [range])

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6">
      <div className="flex justify-between items-center mb-6" ref={containerRef}>
        <h2 className="text-xl font-semibold text-gray-900">Conversations</h2>
        <div className="relative">
          <button
            type="button"
            aria-haspopup="listbox"
            aria-expanded={open}
            onClick={() => setOpen(o => !o)}
            className="flex items-center space-x-1 text-sm text-gray-700 border border-gray-300 hover:border-gray-400 px-3 py-1.5 rounded-md bg-white shadow-sm"
          >
            <span>{range.label}</span>
            <ChevronDown className={`w-4 h-4 text-gray-600 transition-transform ${open ? 'rotate-180' : ''}`} />
          </button>
          {open && (
            <ul
              role="listbox"
              className="absolute right-0 mt-2 w-48 rounded-md border border-gray-200 bg-white shadow-lg z-10 py-1 text-sm"
            >
              {RANGE_OPTIONS.map(opt => (
                <li key={opt.value}>
                  <button
                    role="option"
                    aria-selected={opt.value === range.value}
                    onClick={() => {
                      setRange(opt)
                      setOpen(false)
                    }}
                    className={`w-full text-left px-3 py-1.5 hover:bg-gray-50 ${
                      opt.value === range.value ? 'bg-gray-100 font-medium' : 'font-normal'
                    }`}
                  >
                    {opt.label}
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-200">
              <th className="text-left py-3 px-4 font-medium text-gray-900">User ID</th>
              <th className="text-left py-3 px-4 font-medium text-gray-900">Agent</th>
              <th className="text-left py-3 px-4 font-medium text-gray-900">Date / Time</th>
              <th className="text-left py-3 px-4 font-medium text-gray-900">Messages</th>
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 && (
              <tr>
                <td colSpan={4} className="py-6 px-4 text-center text-gray-500 text-sm">
                  No conversations in this range.
                </td>
              </tr>
            )}
            {filtered.map((conversation, index) => (
              <tr key={index} className="border-b border-gray-100">
                <td className="py-3 px-4 text-gray-900">{conversation.userId}</td>
                <td className="py-3 px-4 text-gray-900">{conversation.agent}</td>
                <td className="py-3 px-4 text-gray-900">{conversation.dateTime}</td>
                <td className="py-3 px-4">
                  <button className="text-blue-600 hover:text-blue-800 font-medium">View Transcript</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
