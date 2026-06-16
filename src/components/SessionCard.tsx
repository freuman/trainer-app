import React from 'react'
import { Card } from './Card'
import type { FitnessSession } from '@/types'

interface SessionCardProps {
  session: FitnessSession
  clientName: string
  exerciseCount?: number
  onClick?: () => void
}

export function SessionCard({ session, clientName, exerciseCount = 0, onClick }: SessionCardProps) {
  const statusColors = {
    scheduled: 'bg-gray-100 text-gray-800',
    in_progress: 'bg-blue-100 text-blue-800',
    completed: 'bg-green-100 text-green-800',
    missed: 'bg-red-100 text-red-800',
  }

  const scheduledTime = new Date(session.scheduled_datetime).toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
  })

  return (
    <Card onClick={onClick} className="hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between gap-2 mb-2">
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold truncate">{clientName}</h3>
          <p className="text-sm text-gray-600">{scheduledTime}</p>
        </div>
        <span className={`px-3 py-1 text-xs font-medium rounded-full flex-shrink-0 ${statusColors[session.status]}`}>
          {session.status}
        </span>
      </div>
      {exerciseCount > 0 && <p className="text-xs text-gray-600">{exerciseCount} exercise{exerciseCount !== 1 ? 's' : ''}</p>}
      {session.notes && <p className="text-xs text-gray-600 mt-2 line-clamp-2">{session.notes}</p>}
    </Card>
  )
}
