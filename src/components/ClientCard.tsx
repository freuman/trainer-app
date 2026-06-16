import React from 'react'
import { Card } from './Card'
import type { Client } from '@/types'

interface ClientCardProps {
  client: Client
  onClick?: () => void
  isActive?: boolean
}

export function ClientCard({ client, onClick, isActive }: ClientCardProps) {
  return (
    <Card onClick={onClick} className={isActive ? 'ring-2 ring-blue-500' : ''}>
      <div className="flex items-start justify-between gap-2">
        <div className="flex-1 min-w-0">
          <h3 className="text-lg font-semibold truncate">{client.first_name} {client.last_name}</h3>
          {client.phone && <p className="text-sm text-gray-600">{client.phone}</p>}
          {client.email && <p className="text-xs text-gray-500 truncate">{client.email}</p>}
        </div>
        {isActive && <div className="w-3 h-3 bg-green-500 rounded-full flex-shrink-0 mt-1" />}
      </div>
      {client.notes && <p className="text-xs text-gray-600 mt-2 line-clamp-2">{client.notes}</p>}
    </Card>
  )
}
