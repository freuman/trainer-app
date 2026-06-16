import React, { useState } from 'react'
import { ClientCard } from '@/components/ClientCard'
import { Button } from '@/components/Button'
import { useClients } from '@/hooks/useClients'
import { Search } from 'lucide-react'

interface ClientsProps {
  onSelectClient: (clientId: string) => void
}

export function Clients({ onSelectClient }: ClientsProps) {
  const { clients, loading } = useClients()
  const [searchQuery, setSearchQuery] = useState('')

  const filtered = clients.filter(c =>
    `${c.first_name} ${c.last_name}`.toLowerCase().includes(searchQuery.toLowerCase())
  )

  return (
    <div className="flex flex-col h-full">
      <div className="sticky top-0 bg-white z-10 p-4 border-b border-gray-200">
        <h1 className="text-2xl font-bold mb-3">Clients</h1>
        <div className="relative">
          <Search size={18} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search clients..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
      </div>

      <div className="flex-1 overflow-auto p-4 pb-20">
        {loading ? (
          <p className="text-gray-600 text-center py-8">Loading clients...</p>
        ) : filtered.length === 0 ? (
          <p className="text-gray-600 text-center py-8">
            {clients.length === 0 ? 'No clients yet' : 'No results'}
          </p>
        ) : (
          <div className="space-y-3">
            {filtered.map((client) => (
              <ClientCard
                key={client.client_id}
                client={client}
                onClick={() => onSelectClient(client.client_id)}
              />
            ))}
          </div>
        )}
      </div>

      <div className="p-4 border-t border-gray-200 bg-white">
        <Button fullWidth size="lg" onClick={() => console.log('Add client')}>
          + Add Client
        </Button>
      </div>
    </div>
  )
}
